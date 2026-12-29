"use client";

import { useReducedMotion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export type CharacterEventType =
  | "sleepyhead-run"
  | "sleepyhead-return"
  | "sleepyhead-wake";

export interface CharacterEvent {
  type: CharacterEventType;
  source?: string;
}

type Listener = (event: CharacterEvent) => void;

interface CharacterAnimationContextValue {
  sectionRef: RefObject<HTMLElement | null>;
  /** True while the section is in the viewport. */
  inView: boolean;
  /** True while the browser tab is visible and focused. */
  tabVisible: boolean;
  reducedMotion: boolean;
  /** True while Sleepyhead is running across or returning through the section. */
  runnerActive: boolean;
  setRunnerActive: (active: boolean) => void;
  /** Number of times Sleepyhead has been woken during this page session. */
  wakeCount: number;
  recordWake: () => number;
  emit: (event: CharacterEvent) => void;
  subscribe: (listener: Listener) => () => void;
  setCharacterBusy: (id: string, busy: boolean) => void;
  isOtherCharacterBusy: (id: string) => boolean;
}

const CharacterAnimationContext =
  createContext<CharacterAnimationContextValue | null>(null);

const WAKE_COUNT_KEY = "deephour-sleepyhead-wakes";

interface CharacterAnimationControllerProps {
  sectionRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

/**
 * Shared runtime for the character cast in one section.
 * It tracks viewport/tab visibility, session wake count and small character
 * events so Sleepyhead's run can ripple through the other mascots.
 */
export function CharacterAnimationController({
  sectionRef,
  children,
}: CharacterAnimationControllerProps) {
  const reduce = useReducedMotion();
  const reducedMotion = Boolean(reduce);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [runnerActive, setRunnerActiveState] = useState(false);
  const [wakeCount, setWakeCount] = useState(0);

  const listeners = useRef(new Set<Listener>());
  const wakeCountRef = useRef(0);
  const busyRef = useRef(new Set<string>());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    function update() {
      setTabVisible(!document.hidden);
    }
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("focus", update);
    window.addEventListener("blur", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("focus", update);
      window.removeEventListener("blur", update);
    };
  }, []);

  useEffect(() => {
    try {
      const stored = Number(window.sessionStorage.getItem(WAKE_COUNT_KEY) || "0");
      if (Number.isFinite(stored) && stored > 0) {
        wakeCountRef.current = stored;
        setWakeCount(stored);
      }
    } catch {
      // Storage can be unavailable in private browsing. Session count still works in memory.
    }
  }, []);

  const recordWake = useCallback(() => {
    const next = wakeCountRef.current + 1;
    wakeCountRef.current = next;
    setWakeCount(next);
    try {
      window.sessionStorage.setItem(WAKE_COUNT_KEY, String(next));
    } catch {
      // Ignore storage failures.
    }
    return next;
  }, []);

  const setRunnerActive = useCallback((active: boolean) => {
    setRunnerActiveState((previous) => (previous === active ? previous : active));
  }, []);

  const emit = useCallback((event: CharacterEvent) => {
    listeners.current.forEach((listener) => listener(event));
  }, []);

  const subscribe = useCallback((listener: Listener) => {
    listeners.current.add(listener);
    return () => {
      listeners.current.delete(listener);
    };
  }, []);

  const setCharacterBusy = useCallback((id: string, busy: boolean) => {
    if (busy) busyRef.current.add(id);
    else busyRef.current.delete(id);
  }, []);

  const isOtherCharacterBusy = useCallback((id: string) => {
    for (const key of busyRef.current) {
      if (key !== id) return true;
    }
    return false;
  }, []);

  const value = useMemo(
    () => ({
      sectionRef,
      inView,
      tabVisible,
      reducedMotion,
      runnerActive,
      setRunnerActive,
      wakeCount,
      recordWake,
      emit,
      subscribe,
      setCharacterBusy,
      isOtherCharacterBusy,
    }),
    [
      sectionRef,
      inView,
      tabVisible,
      reducedMotion,
      runnerActive,
      setRunnerActive,
      wakeCount,
      recordWake,
      emit,
      subscribe,
      setCharacterBusy,
      isOtherCharacterBusy,
    ],
  );

  return (
    <CharacterAnimationContext.Provider value={value}>
      {children}
    </CharacterAnimationContext.Provider>
  );
}

export function useCharacterController() {
  const context = useContext(CharacterAnimationContext);
  if (!context) {
    throw new Error(
      "useCharacterController must be used inside CharacterAnimationController",
    );
  }
  return context;
}

/** Subscribe to one character event without re-rendering the whole section. */
export function useCharacterEvent(
  type: CharacterEventType,
  handler: (event: CharacterEvent) => void,
) {
  const { subscribe } = useCharacterController();
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    return subscribe((event) => {
      if (event.type === type) handlerRef.current(event);
    });
  }, [subscribe, type]);
}
