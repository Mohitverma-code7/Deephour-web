"use client";

import { AnimatePresence, motion, type TargetAndTransition, type Transition } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/cn";
import {
  Butterfly,
  type ButterflyPhase,
} from "@/components/landing/mascots/character-butterfly";
import {
  CharacterAnimationController,
  useCharacterController,
} from "@/components/landing/mascots/character-animation-controller";
import { CharacterParticles } from "@/components/landing/mascots/character-particles";
import {
  HandwrittenSign,
  HandwrittenSpeechBubble,
} from "@/components/landing/mascots/handwritten-speech-bubble";
import { mascotPalettes } from "@/components/landing/mascots/mascot-shell";

export type SleepyState =
  | "sleeping"
  | "waking"
  | "surprised"
  | "running"
  | "hiding"
  | "peeking"
  | "returning"
  | "yawning"
  | "annoyed"
  | "gardening"
  | "chasingButterfly"
  | "showingMessage";

const TRANSITIONS: Record<SleepyState, SleepyState[]> = {
  sleeping: ["waking", "annoyed", "gardening", "chasingButterfly", "showingMessage"],
  waking: ["surprised", "sleeping", "showingMessage"],
  surprised: ["running", "sleeping", "showingMessage"],
  running: ["hiding"],
  hiding: ["peeking", "returning"],
  peeking: ["hiding"],
  returning: ["yawning"],
  yawning: ["sleeping"],
  annoyed: ["sleeping"],
  gardening: ["sleeping"],
  chasingButterfly: ["sleeping"],
  showingMessage: ["sleeping"],
};

const ANNOYED_MESSAGES = [
  "Let me sleep!",
  "Five more minutes...",
  "Seriously? Again?",
  "I'm on a break.",
  "Even productivity needs a nap.",
] as const;

const SIGN_MESSAGES = [
  "Rest is productive too.",
  "One thing at a time.",
  "Go drink some water.",
  "You're doing fine.",
  "Slow down a little.",
  "Not everything needs to be done today.",
  "Take a moment.",
  "Five more minutes...",
  "Doing less is sometimes doing more.",
  "Make time for what matters.",
] as const;

const COOLDOWN_MS = 900;
const HOVER_DELAY_MS = 120;
const FIRST_AUTO_EGG_MS = 13000;

interface Geometry {
  laneWidth: number;
  rootWidth: number;
  leftPad: number;
  travelX: number;
  hideX: number;
  peekX: number;
  runDuration: number;
  returnDuration: number;
}

interface SleepyheadProps {
  className?: string;
}

interface LosSleepyProps extends SleepyheadProps {
  inView: boolean;
  tabVisible: boolean;
  reducedMotion: boolean;
  wakeCount: number;
  recordWake: () => number;
  emit: (event: { type: "sleepyhead-run" | "sleepyhead-return"; source?: string }) => void;
  setRunnerActive: (active: boolean) => void;
  isOtherCharacterBusy: (id: string) => boolean;
}

function sameGeometry(a: Geometry | null, b: Geometry) {
  return (
    a !== null &&
    Math.abs(a.laneWidth - b.laneWidth) < 0.5 &&
    Math.abs(a.rootWidth - b.rootWidth) < 0.5 &&
    Math.abs(a.leftPad - b.leftPad) < 0.5 &&
    Math.abs(a.travelX - b.travelX) < 0.5
  );
}

function SleepyheadInner({
  className,
  inView,
  tabVisible,
  reducedMotion,
  wakeCount,
  recordWake,
  emit,
  setRunnerActive,
  isOtherCharacterBusy,
}: LosSleepyProps) {
  const p = mascotPalettes.light;
  const [state, setState] = useState<SleepyState>("sleeping");
  const [gardenStage, setGardenStage] = useState(0);
  const [butterflyPhase, setButterflyPhase] = useState<ButterflyPhase>("arrive");
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  const stateRef = useRef<SleepyState>("sleeping");
  const geometryRef = useRef<Geometry | null>(null);
  const readyAtRef = useRef(0);
  const peekedRef = useRef(false);
  const hoveredRef = useRef(false);
  const hoverTimerRef = useRef<number | null>(null);
  const pointerTypeRef = useRef("mouse");
  const touchTapRef = useRef(0);
  const autoCountRef = useRef(0);
  const laneRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const idleActive = inView && tabVisible && !reducedMotion;
  const currentIndex = Math.max(0, wakeCount - 1);
  const annoyedMessage = ANNOYED_MESSAGES[currentIndex % ANNOYED_MESSAGES.length];
  const signMessage = SIGN_MESSAGES[currentIndex % SIGN_MESSAGES.length];

  const go = useCallback((next: SleepyState) => {
    const previous = stateRef.current;
    if (previous === next) return false;
    if (!TRANSITIONS[previous].includes(next)) return false;
    stateRef.current = next;
    setState(next);
    return true;
  }, []);

  /* Measure the real section lane and mascot so the run path adapts to every width. */
  useEffect(() => {
    const lane = laneRef.current;
    const root = rootRef.current;
    if (!lane || !root) return;

    function measure() {
      const currentLane = laneRef.current;
      const currentRoot = rootRef.current;
      if (!currentLane || !currentRoot) return;
      const laneWidth = currentLane.clientWidth;
      const rootWidth = currentRoot.offsetWidth || 112;
      const leftPad = currentRoot.offsetLeft;
      const travelX = Math.max(0, laneWidth - rootWidth - leftPad * 2);
      const hideX = travelX + rootWidth * 1.02;
      const peekX = travelX + rootWidth * 0.72;
      const runDuration = Math.min(1900, Math.max(900, 600 + travelX * 0.85));
      const returnDuration = Math.min(4200, Math.max(1600, runDuration * 1.8));
      const next: Geometry = {
        laneWidth,
        rootWidth,
        leftPad,
        travelX,
        hideX,
        peekX,
        runDuration,
        returnDuration,
      };
      geometryRef.current = next;
      setGeometry((previous) => (sameGeometry(previous, next) ? previous : next));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(lane);
    observer.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* Timeline for every state. Timers live in this effect, so a state change always cleans them. */
  useEffect(() => {
    const timeouts: number[] = [];
    const later = (ms: number, fn: () => void) => {
      timeouts.push(window.setTimeout(fn, ms));
    };
    const geo = geometryRef.current;

    switch (state) {
      case "waking": {
        if (reducedMotion) {
          later(1500, () => go("sleeping"));
        } else {
          later(650, () => go("surprised"));
        }
        break;
      }
      case "surprised": {
        later(450, () => go("running"));
        break;
      }
      case "running": {
        peekedRef.current = false;
        emit({ type: "sleepyhead-run", source: "sleepyhead" });
        later((geo?.runDuration ?? 1400) + 30, () => go("hiding"));
        break;
      }
      case "hiding": {
        if (peekedRef.current) {
          later(1300, () => go("returning"));
        } else {
          later(1400, () => go("peeking"));
        }
        break;
      }
      case "peeking": {
        later(1800, () => {
          peekedRef.current = true;
          go("hiding");
        });
        break;
      }
      case "returning": {
        emit({ type: "sleepyhead-return", source: "sleepyhead" });
        later((geo?.returnDuration ?? 2400) + 60, () => go("yawning"));
        break;
      }
      case "yawning": {
        later(1550, () => go("sleeping"));
        break;
      }
      case "annoyed": {
        later(3600, () => go("sleeping"));
        break;
      }
      case "gardening": {
        setGardenStage(0);
        later(650, () => setGardenStage(1));
        later(2150, () => setGardenStage(2));
        later(3550, () => setGardenStage(3));
        later(4750, () => setGardenStage(4));
        later(6400, () => go("sleeping"));
        break;
      }
      case "chasingButterfly": {
        setButterflyPhase("arrive");
        later(1000, () => setButterflyPhase("landed"));
        later(2300, () => setButterflyPhase("depart"));
        later(3100, () => setButterflyPhase("chase"));
        later(4200, () => setButterflyPhase("shrug"));
        later(5600, () => go("sleeping"));
        break;
      }
      case "showingMessage": {
        later(3600, () => go("sleeping"));
        break;
      }
      case "sleeping": {
        readyAtRef.current = Date.now() + COOLDOWN_MS;
        break;
      }
    }

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [state, reducedMotion, go, emit]);

  /* Tell the rest of the cast when Sleepyhead is travelling. */
  useEffect(() => {
    const travelling = state === "running" || state === "returning";
    setRunnerActive(travelling);
    return () => {
      if (travelling) setRunnerActive(false);
    };
  }, [state, setRunnerActive]);

  /* Occasional automatic Easter eggs, only while idle, visible and awake in the tab. */
  useEffect(() => {
    if (state !== "sleeping" || !idleActive) return;
    const count = autoCountRef.current;
    const delay = count === 0 ? FIRST_AUTO_EGG_MS : 34000 + ((count * 7919) % 12000);
    const id = window.setTimeout(() => {
      if (
        stateRef.current !== "sleeping" ||
        document.hidden ||
        hoveredRef.current ||
        isOtherCharacterBusy("sleepyhead")
      ) {
        return;
      }
      const kind = count % 2 === 0 ? "gardening" : "chasingButterfly";
      autoCountRef.current = count + 1;
      go(kind);
    }, delay);
    return () => window.clearTimeout(id);
  }, [state, idleActive, go, isOtherCharacterBusy]);

  const cancelHover = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelHover();
  }, [cancelHover]);

  const readyToInteract = () =>
    stateRef.current === "sleeping" && Date.now() >= readyAtRef.current && !document.hidden;

  const startWake = useCallback(() => {
    if (!readyToInteract()) return;
    cancelHover();
    const nextCount = recordWake();
    const annoyed = nextCount % 3 === 0;
    if (annoyed) {
      go("annoyed");
    } else {
      go("waking");
    }
  }, [cancelHover, go, recordWake]);

  const startSign = useCallback(() => {
    const current = stateRef.current;
    const allowed =
      current === "waking" || current === "surprised" || current === "sleeping";
    if (!allowed) return;
    if (current === "sleeping" && Date.now() < readyAtRef.current) return;
    cancelHover();
    go("showingMessage");
  }, [cancelHover, go]);

  function handleActivate(kind: "mouse" | "touch" | "keyboard") {
    const current = stateRef.current;
    if (kind === "keyboard") {
      startSign();
      return;
    }
    if (kind === "touch") {
      if (current === "sleeping") {
        if (!readyToInteract()) return;
        touchTapRef.current += 1;
        if (touchTapRef.current % 3 === 0) startSign();
        else startWake();
      } else if (current === "waking" || current === "surprised") {
        startSign();
      }
      return;
    }
    // Mouse click. A quick click during the hover wake-up shows a sign instead.
    if (
      current === "sleeping" ||
      current === "waking" ||
      current === "surprised"
    ) {
      startSign();
    }
  }

  /* ----- Geometry-driven root motion ----- */
  const geo = geometry;
  let rootAnimate: TargetAndTransition;
  let rootTransition: Transition = { type: "spring", stiffness: 240, damping: 24 };

  switch (state) {
    case "running": {
      rootAnimate = { x: geo?.travelX ?? 0, opacity: 1, rotate: 3 };
      rootTransition = {
        x: { duration: geo?.runDuration ? geo.runDuration / 1000 : 1.4, ease: "easeInOut" },
        rotate: { duration: 0.25 },
        opacity: { duration: 0.2 },
      };
      break;
    }
    case "hiding": {
      rootAnimate = { x: geo?.hideX ?? 0, opacity: 0, rotate: 0 };
      rootTransition = {
        x: { duration: 0.6, ease: "easeIn" },
        opacity: { duration: 0.55, ease: "easeIn" },
      };
      break;
    }
    case "peeking": {
      rootAnimate = { x: geo?.peekX ?? 0, opacity: 1, rotate: -3 };
      rootTransition = {
        x: { duration: 0.55, ease: "easeOut" },
        opacity: { duration: 0.2 },
        rotate: { duration: 0.3 },
      };
      break;
    }
    case "returning": {
      const hideX = geo?.hideX ?? 0;
      const peekX = geo?.peekX ?? 0;
      const travelX = geo?.travelX ?? 0;
      const midX = travelX * 0.55;
      rootAnimate = {
        x: [hideX, peekX, midX, midX, 0],
        opacity: 1,
        rotate: 0,
      };
      rootTransition = {
        x: {
          duration: geo?.returnDuration ? geo.returnDuration / 1000 : 2.4,
          times: [0, 0.12, 0.48, 0.58, 1],
          ease: "easeInOut",
        },
        opacity: { duration: 0.2 },
        rotate: { duration: 0.2 },
      };
      break;
    }
    case "chasingButterfly": {
      rootAnimate = reducedMotion
        ? { x: 0, opacity: 1, rotate: 0 }
        : { x: [0, 16, 4, 20, 0], opacity: 1, rotate: 0 };
      rootTransition = {
        x: { duration: 2.4, repeat: reducedMotion ? 0 : 1, ease: "easeInOut" },
        opacity: { duration: 0.2 },
      };
      break;
    }
    case "waking":
    case "surprised": {
      rootAnimate = { x: 0, opacity: 1, rotate: 0 };
      rootTransition = { x: { duration: 0.25 }, opacity: { duration: 0.2 } };
      break;
    }
    default: {
      rootAnimate = { x: 0, opacity: 1, rotate: 0 };
      rootTransition = { type: "spring", stiffness: 240, damping: 24 };
    }
  }

  /* ----- Body bounce and pose ----- */
  let bounceAnimate: TargetAndTransition;
  switch (state) {
    case "sleeping": {
      bounceAnimate = idleActive
        ? {
            y: [0, -1.2, 0, 0, -1.8, 0],
            rotate: [0, 0.7, 0, 0, -1.2, 0],
            transition: {
              duration: 15,
              times: [0, 0.12, 0.24, 0.55, 0.7, 1],
              repeat: Infinity,
              ease: "easeInOut",
            },
          }
        : { y: 0, rotate: 0 };
      break;
    }
    case "waking": {
      bounceAnimate = {
        y: [0, -15, -4, 0],
        rotate: [0, -2, 1, 0],
        transition: { duration: 0.6, times: [0, 0.38, 0.72, 1], ease: "easeOut" },
      };
      break;
    }
    case "surprised": {
      bounceAnimate = {
        y: [0, -4, 0],
        rotate: [0, 1.5, 0],
        transition: { duration: 0.42, ease: "easeInOut" },
      };
      break;
    }
    case "running": {
      bounceAnimate = {
        y: [0, -6, 0],
        rotate: [2, -1, 2],
        transition: { duration: 0.4, repeat: Infinity, ease: "easeInOut" },
      };
      break;
    }
    case "returning": {
      bounceAnimate = {
        y: [0, -3, 0],
        rotate: [-1, 1, -1],
        transition: { duration: 0.64, repeat: Infinity, ease: "easeInOut" },
      };
      break;
    }
    case "yawning": {
      bounceAnimate = {
        y: [0, -2, 0],
        rotate: [0, 0.6, 0],
        transition: { duration: 1.5, ease: "easeInOut" },
      };
      break;
    }
    case "annoyed": {
      bounceAnimate = {
        y: [0, -3, 0],
        rotate: [0, -3, 3, -2, 0],
        transition: { duration: 0.75, ease: "easeInOut" },
      };
      break;
    }
    case "gardening": {
      bounceAnimate = idleActive
        ? {
            y: [0, -1.5, 0],
            rotate: [0, 0.6, 0],
            transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          }
        : { y: 0, rotate: 0 };
      break;
    }
    case "chasingButterfly": {
      bounceAnimate = {
        y: [0, -4, 0],
        rotate: [0, 2, 0],
        transition: { duration: 0.38, repeat: Infinity, ease: "easeInOut" },
      };
      break;
    }
    case "showingMessage": {
      bounceAnimate = {
        y: [0, -5, 0],
        rotate: [0, -1, 0],
        transition: { duration: 0.45, ease: "easeOut" },
      };
      break;
    }
    default: {
      bounceAnimate = { y: 0, rotate: 0 };
    }
  }

  const asleep = state === "sleeping";
  const facing =
    state === "returning" || state === "hiding" || state === "peeking" ? -1 : 1;

  const poseAnimate: TargetAndTransition =
    asleep
      ? { y: 12, scaleY: 0.92, scaleX: 0.98 }
      : state === "yawning"
        ? {
            y: [0, 12],
            scaleY: [1, 0.92],
            scaleX: [1, 0.98],
            transition: { duration: 1.5, ease: "easeInOut" },
          }
        : {
            y: 0,
            scaleY: 1,
            scaleX: 1,
            transition: { type: "spring", stiffness: 260, damping: 22 },
          };
  const poseTransition: Transition = asleep
    ? { type: "spring", stiffness: 260, damping: 22 }
    : state === "yawning"
      ? { duration: 1.5, ease: "easeInOut" }
      : { type: "spring", stiffness: 260, damping: 22 };

  const bodyAnimate: TargetAndTransition =
    asleep && idleActive
      ? {
          scaleY: [1, 1.02, 1],
          rotate: [0, 0.8, 0, 0, -1.1, 0],
          transition: {
            duration: 4.4,
            times: [0, 0.5, 0.62, 0.68, 0.8, 1],
            repeat: Infinity,
            ease: "easeInOut",
          },
        }
      : state === "yawning"
        ? {
            scaleY: [1, 1.03, 1],
            rotate: [0, -1, 0],
            transition: { duration: 1.5, ease: "easeInOut" },
          }
        : state === "annoyed"
          ? {
              scaleY: [1, 1.03, 1],
              rotate: [0, -2, 2, -1, 0],
              transition: { duration: 0.75, ease: "easeInOut" },
            }
          : state === "gardening"
            ? {
                scaleY: [1, 1.015, 1],
                rotate: [0, 0.6, 0],
                transition: {
                  duration: idleActive ? 3.2 : 0.3,
                  repeat: idleActive ? Infinity : 0,
                  ease: "easeInOut",
                },
              }
            : { scaleY: 1, rotate: 0, transition: { duration: 0.25 } };

  const pillowAnimate: TargetAndTransition =
    asleep
      ? { opacity: 1, transition: { duration: 0.25 } }
      : state === "yawning"
        ? {
            opacity: [0, 0, 1],
            transition: { duration: 1.5, times: [0, 0.52, 1], ease: "easeInOut" },
          }
        : { opacity: 0, transition: { duration: 0.15 } };

  const shadowAnimate: TargetAndTransition =
    state === "running"
      ? { scaleX: 1.16, opacity: 0.1 }
      : state === "hiding" || state === "peeking" || state === "returning"
        ? { scaleX: 0.82, opacity: 0.08 }
        : state === "waking" || state === "surprised"
          ? { scaleX: 0.86, opacity: 0.09 }
          : { scaleX: 1, opacity: 0.14 };

  /* ----- Arms and legs ----- */
  type RotateMotion = {
    rotate: number | number[];
    transition: Transition;
  };
  const swing = (
    values: number[],
    duration: number,
    repeat = Infinity,
    delay = 0,
  ): RotateMotion => ({
    rotate: values,
    transition: { duration, repeat: idleActive || state !== "sleeping" ? repeat : 0, ease: "easeInOut", delay },
  });

  let leftArmAnimate: TargetAndTransition;
  let rightArmAnimate: TargetAndTransition;
  switch (state) {
    case "sleeping": {
      leftArmAnimate = idleActive ? swing([5, -2, 5], 4.4, Infinity) : { rotate: 2 };
      rightArmAnimate = idleActive ? swing([-5, 2, -5], 4.4, Infinity) : { rotate: -2 };
      break;
    }
    case "waking":
    case "surprised": {
      leftArmAnimate = { rotate: 58, transition: { type: "spring", stiffness: 300, damping: 14 } };
      rightArmAnimate = { rotate: -58, transition: { type: "spring", stiffness: 300, damping: 14 } };
      break;
    }
    case "running": {
      leftArmAnimate = swing([38, -28, 38], 0.4);
      rightArmAnimate = swing([-38, 28, -38], 0.4);
      break;
    }
    case "returning": {
      leftArmAnimate = swing([18, -14, 18], 0.68);
      rightArmAnimate = swing([-18, 14, -18], 0.68);
      break;
    }
    case "yawning": {
      leftArmAnimate = swing([104, 128, 104], 1.4, 0);
      rightArmAnimate = swing([-104, -128, -104], 1.4, 0);
      break;
    }
    case "annoyed": {
      leftArmAnimate = { rotate: 0 };
      rightArmAnimate = { rotate: 0 };
      break;
    }
    case "gardening": {
      leftArmAnimate = idleActive ? swing([5, -2, 5], 3.2, Infinity) : { rotate: 2 };
      rightArmAnimate =
        gardenStage === 0
          ? { rotate: -14, transition: { type: "spring", stiffness: 220, damping: 18 } }
          : gardenStage === 4
            ? { rotate: 8, transition: { duration: 0.4 } }
            : {
                rotate: gardenStage === 1 ? [-64, -74, -64] : -68,
                transition:
                  gardenStage === 1
                    ? { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
                    : { type: "spring", stiffness: 220, damping: 18 },
              };
      break;
    }
    case "showingMessage": {
      leftArmAnimate = { rotate: 4, transition: { type: "spring", stiffness: 240, damping: 18 } };
      rightArmAnimate = { rotate: -112, transition: { type: "spring", stiffness: 260, damping: 15 } };
      break;
    }
    case "chasingButterfly": {
      leftArmAnimate = swing([72, 104, 72], 0.5);
      rightArmAnimate = swing([-84, -112, -84], 0.5);
      break;
    }
    case "peeking": {
      leftArmAnimate = { rotate: 10 };
      rightArmAnimate = { rotate: -10 };
      break;
    }
    default: {
      leftArmAnimate = { rotate: 2 };
      rightArmAnimate = { rotate: -2 };
    }
  }

  let legLeftAnimate: TargetAndTransition;
  let legRightAnimate: TargetAndTransition;
  switch (state) {
    case "running": {
      legLeftAnimate = swing([32, -32, 32], 0.32);
      legRightAnimate = swing([-32, 32, -32], 0.32);
      break;
    }
    case "returning": {
      legLeftAnimate = swing([16, -16, 16], 0.62);
      legRightAnimate = swing([-16, 16, -16], 0.62);
      break;
    }
    case "chasingButterfly": {
      legLeftAnimate = swing([20, -20, 20], 0.34);
      legRightAnimate = swing([-20, 20, -20], 0.34);
      break;
    }
    case "gardening": {
      legLeftAnimate = { rotate: 2 };
      legRightAnimate = { rotate: -2 };
      break;
    }
    default: {
      legLeftAnimate = { rotate: 0, transition: { duration: 0.25 } };
      legRightAnimate = { rotate: 0, transition: { duration: 0.25 } };
    }
  }

  /* ----- Face ----- */
  const oneEye =
    state === "chasingButterfly" &&
    (butterflyPhase === "arrive" || butterflyPhase === "landed");
  const closedEyes =
    asleep ||
    state === "yawning" ||
    (state === "chasingButterfly" && butterflyPhase === "shrug");
  const showOpenEyes = !asleep && !oneEye && !closedEyes;
  const eyeScale =
    state === "waking" || state === "surprised"
      ? 1.13
      : state === "returning"
        ? 0.72
        : state === "peeking"
          ? 0.86
          : state === "annoyed"
            ? 0.84
            : 1;
  const surpriseMouth = state === "waking" || state === "surprised";
  const yawnMouth = state === "yawning";
  const annoyedMouth = state === "annoyed";
  const tiredMouth = state === "returning";
  const sleepingMouth = asleep;
  const smileMouth = !surpriseMouth && !yawnMouth && !annoyedMouth && !tiredMouth && !sleepingMouth;

  const pupilLook: TargetAndTransition = (() => {
    if (state === "peeking" && idleActive) {
      return { x: [-2.5, 2.2, -2.5], transition: { duration: 1.3, repeat: Infinity, ease: "easeInOut" } };
    }
    if (state === "chasingButterfly" && butterflyPhase === "chase") {
      return { x: [2, 3, 2], transition: { duration: 0.8, repeat: Infinity, ease: "easeInOut" } };
    }
    if (state === "chasingButterfly" && butterflyPhase === "depart") {
      return { x: 2.5 };
    }
    if (state === "gardening") {
      return { x: [0, 2, 0], transition: { duration: 2.2, repeat: idleActive ? Infinity : 0, ease: "easeInOut" } };
    }
    return { x: 0 };
  })();

  const stage = gardenStage;
  const showGarden = state === "gardening";

  return (
    <div
      ref={laneRef}
      data-sleepy-lane=""
      className="pointer-events-none absolute inset-0 z-20"
    >
      <motion.div
        ref={rootRef}
        role="button"
        tabIndex={0}
        aria-label="Sleepyhead, a sleepy napping bean. Press to wake him or see a note."
        data-sleepy-state={state}
        onPointerDown={(event) => {
          pointerTypeRef.current = event.pointerType || "mouse";
        }}
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return;
          hoveredRef.current = true;
          cancelHover();
          const attemptWake = () => {
            if (!hoveredRef.current) return;
            const current = stateRef.current;
            if (current === "sleeping" && Date.now() < readyAtRef.current) {
              hoverTimerRef.current = window.setTimeout(
                attemptWake,
                readyAtRef.current - Date.now() + 30,
              );
              return;
            }
            if (current === "sleeping") startWake();
          };
          hoverTimerRef.current = window.setTimeout(attemptWake, HOVER_DELAY_MS);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          hoveredRef.current = false;
          cancelHover();
        }}
        onClick={(event) => {
          if (event.detail === 0) {
            handleActivate("keyboard");
            return;
          }
          const kind = pointerTypeRef.current === "touch" ? "touch" : "mouse";
          handleActivate(kind);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleActivate("keyboard");
          }
        }}
        animate={rootAnimate}
        transition={rootTransition}
        className={cn(
          "pointer-events-auto group absolute bottom-2 left-[clamp(1rem,2vw,2rem)] w-24 cursor-pointer touch-manipulation select-none rounded-full outline-offset-4 sm:w-28 xl:w-32",
          className,
        )}
      >
        {/* soft organic ground shadow */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-1 left-1/2 h-2.5 w-[62%] -translate-x-1/2 rounded-full bg-ink/15 blur-[1.5px]"
          animate={shadowAnimate}
          transition={{ duration: 0.3 }}
        />

        <motion.div
          animate={{ scaleX: facing }}
          transition={{ duration: 0.14 }}
          style={{ transformOrigin: "50% 100%" }}
        >
          <motion.div animate={bounceAnimate}>
            <svg
              viewBox="0 0 200 200"
              className="block h-auto w-full overflow-visible"
              aria-hidden="true"
              focusable="false"
            >
              {/* pillow: behind the body, visible while sleeping */}
              <motion.g data-layer="pillow" animate={pillowAnimate}>
                <path
                  d="M34 160 C 32 148 46 143 62 146 L 136 148 C 154 147 169 154 169 166 C 169 180 154 190 136 190 L 66 190 C 48 190 34 178 34 160 Z"
                  fill={p.cream}
                  stroke={p.outline}
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                />
                <path
                  d="M52 168 C 76 174 124 174 150 166"
                  fill="none"
                  stroke={p.soft}
                  strokeOpacity={0.45}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </motion.g>

              {/* breathing body group: sits on the pillow while asleep */}
              <motion.g
                data-layer="pose"
                style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                animate={poseAnimate}
                transition={poseTransition}
              >
                {/* legs */}
                <motion.g
                  data-layer="legs"
                  animate={{ opacity: asleep ? 0 : 1 }}
                  transition={{ duration: 0.18 }}
                >
                  <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
                    animate={legLeftAnimate}
                  >
                    <path
                      d="M86 156 C 84 166 85 175 80 181"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={6}
                      strokeLinecap="round"
                    />
                    <ellipse cx={79} cy={185} rx={10} ry={5.4} fill={p.accent} stroke={p.outline} strokeWidth={4} />
                  </motion.g>
                  <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
                    animate={legRightAnimate}
                  >
                    <path
                      d="M114 156 C 116 166 115 175 121 181"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={6}
                      strokeLinecap="round"
                    />
                    <ellipse cx={122} cy={185} rx={10} ry={5.4} fill={p.accent} stroke={p.outline} strokeWidth={4} />
                  </motion.g>
                </motion.g>

                {/* body + face */}
                <motion.g
                  data-layer="body"
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                  animate={bodyAnimate}
                >
                  <path
                    d="M100 56 C 128 55 150 78 151 110 C 152 142 132 164 100 165 C 68 165 48 143 49 110 C 50 78 72 56 100 56 Z"
                    fill={p.peach}
                    stroke={p.outline}
                    strokeWidth={5}
                    strokeLinejoin="round"
                  />
                  <path
                    d="M67 142 C 82 156 122 158 139 138 C 132 154 117 165 100 165 C 82 165 73 156 67 142 Z"
                    fill="#b97d5f"
                    fillOpacity={0.3}
                  />
                  <path
                    d="M72 90 C 78 77 91 69 108 67"
                    fill="none"
                    stroke="#f6f5f0"
                    strokeOpacity={0.32}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />

                  {/* cheeks */}
                  <ellipse cx={65} cy={128} rx={9.5} ry={5.4} fill={p.cream} fillOpacity={0.58} />
                  <ellipse cx={135} cy={127} rx={9.5} ry={5.4} fill={p.cream} fillOpacity={0.58} />

                  {/* closed eyes */}
                  <motion.g
                    data-layer="eyelids"
                    animate={{ opacity: closedEyes ? 1 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <path
                      d="M73 110 C 78 117 88 117 93 109"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.6}
                      strokeLinecap="round"
                    />
                    <path
                      d="M107 108 C 112 115 122 115 127 107"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.6}
                      strokeLinecap="round"
                    />
                  </motion.g>

                  {/* one eye open (butterfly lands) */}
                  <motion.g
                    data-layer="one-eye"
                    animate={{ opacity: oneEye ? 1 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <path
                      d="M73 110 C 78 117 88 117 93 109"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.6}
                      strokeLinecap="round"
                    />
                    <ellipse cx={116} cy={108} rx={9.5} ry={10.5} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
                    <circle cx={117} cy={109} r={4.2} fill={p.pupil} />
                    <circle cx={115.8} cy={107} r={1.6} fill={p.light} />
                  </motion.g>

                  {/* open eyes */}
                  <motion.g
                    data-layer="eyes"
                    style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                    animate={{ opacity: showOpenEyes ? 1 : 0, scaleY: showOpenEyes ? eyeScale : 1 }}
                    transition={{ duration: 0.16 }}
                  >
                    <ellipse cx={84} cy={108} rx={9.8} ry={10.8} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
                    <ellipse cx={116} cy={108} rx={9.8} ry={10.8} fill={p.eye} stroke={p.outline} strokeWidth={4.2} />
                    <motion.g animate={pupilLook}>
                      <circle cx={85} cy={109} r={4.3} fill={p.pupil} />
                      <circle cx={83.8} cy={107.2} r={1.7} fill={p.light} />
                      <circle cx={117} cy={109} r={4.3} fill={p.pupil} />
                      <circle cx={115.8} cy={107.2} r={1.7} fill={p.light} />
                    </motion.g>
                  </motion.g>

                  {/* annoyed eyebrows */}
                  <motion.g
                    data-layer="eyebrows"
                    animate={{ opacity: state === "annoyed" ? 1 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <path d="M72 94 L 92 99" fill="none" stroke={p.outline} strokeWidth={4} strokeLinecap="round" />
                    <path d="M128 93 L 108 99" fill="none" stroke={p.outline} strokeWidth={4} strokeLinecap="round" />
                  </motion.g>

                  {/* mouths */}
                  {sleepingMouth && (
                    <path
                      d="M91 133 C 96 139 104 139 109 132"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.2}
                      strokeLinecap="round"
                    />
                  )}
                  {smileMouth && (
                    <path
                      d="M88 131 C 94 142 107 142 113 130"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.4}
                      strokeLinecap="round"
                    />
                  )}
                  {surpriseMouth && (
                    <ellipse cx={100} cy={135} rx={5.4} ry={6.6} fill={p.pupil} stroke={p.outline} strokeWidth={3.4} />
                  )}
                  {yawnMouth && (
                    <>
                      <ellipse cx={100} cy={136} rx={8.8} ry={10.8} fill={p.pupil} stroke={p.outline} strokeWidth={4} />
                      <path d="M94 142 C 97 139 103 139 106 142 C 103 146 97 146 94 142 Z" fill="#dda8ac" />
                    </>
                  )}
                  {annoyedMouth && (
                    <path
                      d="M91 138 C 96 132 104 132 109 137"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.2}
                      strokeLinecap="round"
                    />
                  )}
                  {tiredMouth && (
                    <path
                      d="M92 135 C 97 133 103 133 108 135"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                  )}
                </motion.g>

                {/* normal arms */}
                <motion.g
                  data-layer="arms"
                  animate={{ opacity: state === "annoyed" ? 0 : 1 }}
                  transition={{ duration: 0.15 }}
                >
                  <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "100% 0%" }}
                    animate={leftArmAnimate}
                  >
                    <path
                      d="M60 123 C 44 128 34 136 28 146"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <path
                      d="M60 123 C 44 128 34 136 28 146"
                      fill="none"
                      stroke={p.peach}
                      strokeWidth={4.8}
                      strokeLinecap="round"
                    />
                  </motion.g>
                  <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "0% 0%" }}
                    animate={rightArmAnimate}
                  >
                    <path
                      d="M140 123 C 156 128 166 136 172 146"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={10}
                      strokeLinecap="round"
                    />
                    <path
                      d="M140 123 C 156 128 166 136 172 146"
                      fill="none"
                      stroke={p.peach}
                      strokeWidth={4.8}
                      strokeLinecap="round"
                    />
                  </motion.g>
                </motion.g>

                {/* crossed arms (annoyed) */}
                <motion.g
                  data-layer="crossed-arms"
                  animate={{ opacity: state === "annoyed" ? 1 : 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <path
                    d="M61 122 C 80 132 104 138 137 122"
                    fill="none"
                    stroke={p.outline}
                    strokeWidth={10}
                    strokeLinecap="round"
                  />
                  <path
                    d="M61 122 C 80 132 104 138 137 122"
                    fill="none"
                    stroke={p.peach}
                    strokeWidth={4.8}
                    strokeLinecap="round"
                  />
                  <path
                    d="M139 124 C 120 134 98 140 63 128"
                    fill="none"
                    stroke={p.outline}
                    strokeWidth={10}
                    strokeLinecap="round"
                  />
                  <path
                    d="M139 124 C 120 134 98 140 63 128"
                    fill="none"
                    stroke={p.peach}
                    strokeWidth={4.8}
                    strokeLinecap="round"
                  />
                </motion.g>
              </motion.g>

              {/* exclamation mark */}
              <motion.g
                data-layer="exclamation"
                initial={false}
                animate={
                  state === "waking" || state === "surprised"
                    ? { opacity: 1, scale: [0.5, 1.16, 1], y: [4, -2, 0], rotate: [-8, 4, 0] }
                    : { opacity: 0, scale: 0.5, y: 4 }
                }
                transition={{ duration: 0.38, ease: "easeOut" }}
                style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                transform="translate(176 58)"
              >
                <path
                  d="M0 0 C 1 -7 3 -14 5 -20"
                  fill="none"
                  stroke={p.outline}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
                <circle cx={6.2} cy={8.5} r={3.5} fill={p.outline} />
              </motion.g>

              {/* gardening Easter egg: soil, sprout, flower and watering can */}
              <motion.g
                data-layer="garden"
                animate={{ opacity: showGarden ? 1 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ellipse
                  cx={194}
                  cy={184}
                  rx={26}
                  ry={5}
                  fill="#b9926d"
                  stroke={p.outline}
                  strokeWidth={3}
                />
                <path
                  d="M176 184 C 180 182 184 182 188 184 M196 185 C 200 182 205 182 209 185"
                  fill="none"
                  stroke={p.outline}
                  strokeOpacity={0.35}
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
                <motion.g
                  data-layer="sprout"
                  initial={false}
                  animate={
                    stage >= 2
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.25, y: 4 }
                  }
                  transition={{ type: "spring", stiffness: 180, damping: 16 }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                >
                  <path
                    d="M194 182 C 192 172 194 164 193 155"
                    fill="none"
                    stroke="#254d3a"
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  <path
                    d="M194 173 C 185 172 182 166 182 161 C 188 160 193 165 194 173 Z"
                    fill="#91a58a"
                    stroke={p.outline}
                    strokeWidth={3}
                    strokeLinejoin="round"
                  />
                  <path
                    d="M194 168 C 202 167 206 162 207 157 C 200 156 195 160 194 168 Z"
                    fill="#b5ceb2"
                    stroke={p.outline}
                    strokeWidth={3}
                    strokeLinejoin="round"
                  />
                </motion.g>
                <motion.g
                  data-layer="flower"
                  initial={false}
                  animate={
                    stage >= 3
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.2, y: 3 }
                  }
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                >
                  <path
                    d="M193 157 C 192 148 192 143 194 137"
                    fill="none"
                    stroke="#254d3a"
                    strokeWidth={3.4}
                    strokeLinecap="round"
                  />
                  <g transform="translate(194 131)">
                    {[0, 60, 120, 180, 240, 300].map((angle) => (
                      <ellipse
                        key={angle}
                        cx={0}
                        cy={-8}
                        rx={4.5}
                        ry={6.5}
                        transform={`rotate(${angle})`}
                        fill={angle % 120 === 0 ? "#dda8ac" : p.cream}
                        stroke={p.outline}
                        strokeWidth={2.4}
                      />
                    ))}
                    <circle r={4.2} fill={p.accent} stroke={p.outline} strokeWidth={2.4} />
                  </g>
                </motion.g>
                <motion.g
                  data-layer="watering-can"
                  initial={false}
                  animate={{
                    opacity: stage >= 1 ? 1 : 0,
                    y: stage >= 4 ? 50 : 0,
                    rotate: stage === 1 ? [12, 22, 12] : stage >= 4 ? 14 : 0,
                  }}
                  transition={{
                    opacity: { duration: 0.25 },
                    y: { duration: 0.35, ease: "easeOut" },
                    rotate:
                      stage === 1
                        ? { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
                        : { duration: 0.3 },
                  }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                >
                  <g transform="translate(159 143)">
                    <path
                      d="M-11 -6 C -18 -12 -22 -3 -15 3"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.4}
                      strokeLinecap="round"
                    />
                    <path
                      d="M-10 -8 L 10 -8 C 12 -8 13 -6 13 -4 L 11 9 C 10 11 8 12 6 12 L -8 12 C -11 12 -13 10 -13 7 L -14 -5 C -14 -7 -12 -8 -10 -8 Z"
                      fill="#91a58a"
                      stroke={p.outline}
                      strokeWidth={4}
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 1 L 26 -8 L 29 -4 L 15 6 Z"
                      fill="#91a58a"
                      stroke={p.outline}
                      strokeWidth={3.6}
                      strokeLinejoin="round"
                    />
                    <path
                      d="M26 -8 C 32 -10 36 -9 40 -5"
                      fill="none"
                      stroke={p.outline}
                      strokeWidth={4.4}
                      strokeLinecap="round"
                    />
                    <path d="M-7 0 C -2 2 3 2 7 0" fill="none" stroke={p.light} strokeOpacity={0.5} strokeWidth={2.6} strokeLinecap="round" />
                  </g>
                </motion.g>
                {/* drops while watering */}
                {stage === 1 && (
                  <g data-layer="water-drops" stroke="#91a58a" strokeWidth={2.6} strokeLinecap="round">
                    {[0, 1, 2].map((index) => (
                      <motion.path
                        key={index}
                        d={`M ${203 + index * 3} ${144 + index * 2} l -1.5 5`}
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.9, 0], y: [0, 24] }}
                        transition={{
                          duration: 0.68,
                          delay: index * 0.18,
                          repeat: Infinity,
                          ease: "easeIn",
                        }}
                      />
                    ))}
                  </g>
                )}
              </motion.g>

              {/* dust behind the feet while running */}
              <CharacterParticles
                kind="dust"
                active={
                  state === "running" ||
                  state === "returning" ||
                  (state === "chasingButterfly" && butterflyPhase === "chase")
                }
                loop
                pattern="trail"
                cx={56}
                cy={184}
                count={4}
                spread={22}
                scale={0.82}
                direction={state === "returning" ? 1 : -1}
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* drifting Zzz */}
        <AnimatePresence>
          {asleep && (
            <motion.div
              key="zzz"
              data-layer="zzz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute left-[58%] top-[2%] w-16 overflow-visible"
            >
              <svg viewBox="0 0 80 60" className="block h-auto w-full overflow-visible" aria-hidden="true">
                {[
                  { x: 10, y: 46, s: 1, delay: 0 },
                  { x: 30, y: 28, s: 0.8, delay: 0.5 },
                  { x: 50, y: 12, s: 0.62, delay: 1 },
                ].map((z) => (
                  <motion.g
                    key={z.x}
                    initial={false}
                    animate={
                      idleActive
                        ? { y: [0, -9, -14], opacity: [0, 0.95, 0], x: [0, 2, 0] }
                        : { y: 0, opacity: 0.72, x: 0 }
                    }
                    transition={{
                      duration: 3.6,
                      times: [0, 0.48, 1],
                      repeat: idleActive ? Infinity : 0,
                      ease: "easeInOut",
                      delay: z.delay,
                    }}
                  >
                    <g transform={`translate(${z.x} ${z.y}) scale(${z.s})`}>
                      <path
                        d="M0 0 H12 L0 12 H12"
                        fill="none"
                        stroke={p.soft}
                        strokeWidth={3.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </motion.g>
                ))}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* annoyed speech bubble */}
        <AnimatePresence>
          {state === "annoyed" && (
            <HandwrittenSpeechBubble
              key="annoyed-bubble"
              className="-top-12 left-[-6px]"
              tail="bottom"
            >
              {annoyedMessage}
            </HandwrittenSpeechBubble>
          )}
        </AnimatePresence>

        {/* cardboard sign for the motivational message */}
        <AnimatePresence>
          {state === "showingMessage" && (
            <HandwrittenSign key="sign" className="bottom-[62%] left-[58%]">
              {signMessage}
            </HandwrittenSign>
          )}
        </AnimatePresence>

        {/* butterfly Easter egg */}
        {state === "chasingButterfly" && (
          <Butterfly phase={butterflyPhase} reducedMotion={reducedMotion} className="left-[46%] top-[1%]" />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Public Sleepyhead component. It must live inside CharacterAnimationController,
 * which is always true inside the "Three steps" section.
 */
export function Sleepyhead({ className }: SleepyheadProps) {
  const controller = useCharacterController();
  return (
    <SleepyheadInner
      className={className}
      inView={controller.inView}
      tabVisible={controller.tabVisible}
      reducedMotion={controller.reducedMotion}
      wakeCount={controller.wakeCount}
      recordWake={controller.recordWake}
      emit={controller.emit}
      setRunnerActive={controller.setRunnerActive}
      isOtherCharacterBusy={controller.isOtherCharacterBusy}
    />
  );
}

/** Optional standalone wrapper used by legacy imports. */
export function SleepyheadWithController({
  className,
  sectionRef,
}: SleepyheadProps & { sectionRef: RefObject<HTMLElement | null> }) {
  return (
    <CharacterAnimationController sectionRef={sectionRef}>
      <Sleepyhead className={className} />
    </CharacterAnimationController>
  );
}
