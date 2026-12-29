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
} from "react";
import { cn } from "@/lib/cn";
import { getMascotConfig, type MascotId } from "@/lib/mascot-config";

type BusEvent = { type: string; source?: MascotId };
type BusListener = (event: BusEvent) => void;

interface MascotContextValue {
  reducedMotion: boolean;
  emit: (event: BusEvent) => void;
  subscribe: (listener: BusListener) => () => void;
}

const MascotContext = createContext<MascotContextValue | null>(null);
const LayerActiveContext = createContext(true);

const noop = () => {};

/** Lightweight provider for shared mascot runtime state and tiny events. */
export function MascotProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const listeners = useRef(new Set<BusListener>());

  const emit = useCallback((event: BusEvent) => {
    listeners.current.forEach((listener) => listener(event));
  }, []);

  const subscribe = useCallback((listener: BusListener) => {
    listeners.current.add(listener);
    return () => {
      listeners.current.delete(listener);
    };
  }, []);

  const value = useMemo(
    () => ({ reducedMotion: Boolean(reduce), emit, subscribe }),
    [reduce, emit, subscribe],
  );

  return <MascotContext.Provider value={value}>{children}</MascotContext.Provider>;
}

export function useMascotBus() {
  const ctx = useContext(MascotContext);
  const emit = ctx?.emit ?? noop;
  const subscribe = ctx?.subscribe ?? (() => noop);
  return { emit, subscribe };
}

export function useMascotReducedMotion() {
  const ctx = useContext(MascotContext);
  const local = useReducedMotion();
  return ctx ? ctx.reducedMotion : Boolean(local);
}

export function useMascotActive() {
  return useContext(LayerActiveContext);
}

/** Combined helper for a character component. */
export function useMascot(id: MascotId) {
  const config = getMascotConfig(id);
  const active = useMascotActive();
  const reducedMotion = useMascotReducedMotion();
  return { config, active, reducedMotion };
}

interface MascotLayerProps {
  id: MascotId;
  className?: string;
  children: ReactNode;
}

/**
 * Placement wrapper: positions a character and pauses it off-screen
 * with an IntersectionObserver. Pointer events pass through the layer.
 */
export function MascotLayer({ id, className, children }: MascotLayerProps) {
  const config = getMascotConfig(id);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => setActive(entries[0]?.isIntersecting ?? true),
      { threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!config.enabled) return null;

  return (
    <LayerActiveContext.Provider value={active}>
      <div
        ref={ref}
        aria-hidden="true"
        data-mascot-layer={id}
        className={cn("pointer-events-none select-none", className)}
      >
        {children}
      </div>
    </LayerActiveContext.Provider>
  );
}
