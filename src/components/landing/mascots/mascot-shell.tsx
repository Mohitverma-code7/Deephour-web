"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type MascotTone = "light" | "dark";

export interface MascotPalette {
  /** Organic outline colour. */
  outline: string;
  /** Main body fill. */
  body: string;
  /** Secondary fill for soft shapes. */
  soft: string;
  /** Accent fill for accessories, cheeks and feet. */
  accent: string;
  /** Highlight fill for inner rings, glints and dials. */
  light: string;
  /** Eye fill. */
  eye: string;
  /** Pupil fill. */
  pupil: string;
  /** Muted peach for warm characters (Sleepyhead, Fisherman). */
  peach: string;
  /** Sage green for plants and accessories. */
  sage: string;
  /** Soft ivory for pillows, books and paper. */
  cream: string;
}

export const mascotPalettes: Record<MascotTone, MascotPalette> = {
  light: {
    outline: "#151714",
    body: "#244b36",
    soft: "#829078",
    accent: "#e6c98f",
    light: "#f6f5f0",
    eye: "#fbfaf6",
    pupil: "#151714",
    peach: "#d69a79",
    sage: "#91a58a",
    cream: "#f4efe2",
  },
  dark: {
    outline: "#f4efe2",
    body: "#e6c98f",
    soft: "#b9c2ad",
    accent: "#b9c2ad",
    light: "#fbfaf6",
    eye: "#1a3828",
    pupil: "#f4efe2",
    peach: "#e2a98a",
    sage: "#b9c2ad",
    cream: "#f4efe2",
  },
};

/** Shared transform so squash and stretch pivots on the feet. */
export const FLOAT_STYLE: CSSProperties = {
  transformBox: "fill-box",
  transformOrigin: "50% 100%",
};

export const CENTER_STYLE: CSSProperties = {
  transformBox: "fill-box",
  transformOrigin: "center",
};

/** Gentle float with squash-and-stretch on hover and press. */
export function floatVariants(options?: {
  duration?: number;
  lift?: number;
  hoverLift?: number;
  delay?: number;
}): Variants {
  const { duration = 3.4, lift = 7, hoverLift = -14, delay = 0 } = options ?? {};
  return {
    idle: {
      y: [0, -lift, 0],
      transition: { duration, repeat: Infinity, ease: "easeInOut", delay },
    },
    hover: {
      y: hoverLift,
      scaleX: 0.965,
      scaleY: 1.05,
      transition: { type: "spring", stiffness: 340, damping: 13 },
    },
    tap: {
      y: hoverLift * 0.55,
      scaleX: 1.07,
      scaleY: 0.9,
      transition: { type: "spring", stiffness: 480, damping: 16 },
    },
  };
}

/** Continuous rotation. Slower idle, faster on hover, fastest on press. */
export function spinVariants(idleDuration = 9, hoverDuration = 1.1): Variants {
  return {
    idle: {
      rotate: [0, 360],
      transition: { duration: idleDuration, repeat: Infinity, ease: "linear" },
    },
    hover: {
      rotate: [0, 360],
      transition: { duration: hoverDuration, repeat: Infinity, ease: "linear" },
    },
    tap: {
      rotate: [0, 360],
      transition: { duration: hoverDuration * 0.45, repeat: Infinity, ease: "linear" },
    },
  };
}

/** Limb swing. Keeps the resting pose while idle, lifts on hover. */
export function limbVariants(options: {
  rest?: number;
  swing?: number;
  duration?: number;
  hoverRaise: number;
  tapRaise?: number;
}): Variants {
  const {
    rest = 0,
    swing = 9,
    duration = 3,
    hoverRaise,
    tapRaise = hoverRaise * 0.6,
  } = options;
  return {
    idle: {
      rotate: [rest - swing, rest + swing, rest - swing],
      transition: { duration, repeat: Infinity, ease: "easeInOut" },
    },
    hover: {
      rotate: hoverRaise,
      transition: { type: "spring", stiffness: 280, damping: 10 },
    },
    tap: {
      rotate: tapRaise,
      transition: { type: "spring", stiffness: 420, damping: 13 },
    },
  };
}

/** Loose accessory sway, like a leaf or antenna. */
export function swayVariants(options: {
  rest?: number;
  swing?: number;
  duration?: number;
  hoverAngle: number;
}): Variants {
  const { rest = 0, swing = 9, duration = 3.8, hoverAngle } = options;
  return {
    idle: {
      rotate: [rest - swing, rest + swing, rest - swing],
      transition: { duration, repeat: Infinity, ease: "easeInOut" },
    },
    hover: {
      rotate: hoverAngle,
      transition: { type: "spring", stiffness: 240, damping: 9 },
    },
    tap: {
      rotate: hoverAngle * 0.55,
      transition: { type: "spring", stiffness: 380, damping: 12 },
    },
  };
}

interface MascotShellProps {
  label: string;
  tone?: MascotTone;
  viewBox?: string;
  className?: string;
  /** When false, idle loops pause while keeping the current pose. */
  active?: boolean;
  /** Keep hover reactions enabled even when reduced motion is on. */
  interactive?: boolean;
  children: ReactNode;
}

export function MascotShell({
  label,
  tone = "light",
  viewBox = "0 0 200 200",
  className,
  active = true,
  interactive = false,
  children,
}: MascotShellProps) {
  const reduceMotion = useReducedMotion();
  const animate = reduceMotion || !active ? undefined : "idle";
  const canReact = active && (interactive || !reduceMotion);

  return (
    <motion.div
      role="img"
      aria-label={label}
      data-tone={tone}
      initial={false}
      animate={animate}
      whileHover={canReact ? "hover" : undefined}
      whileTap={canReact ? "tap" : undefined}
      className={cn("select-none", className)}
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        className="size-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {children}
      </svg>
    </motion.div>
  );
}

const STEADY_TIMES = [0, 0.88, 0.915, 0.95, 1];
const STEADY_VALUES = [1, 1, 0.12, 1, 1];
// Three blinks per loop with uneven spacing, so the face feels alive.
const IRREGULAR_TIMES = [
  0, 0.14, 0.155, 0.17, 0.26, 0.43, 0.62, 0.635, 0.65, 0.75, 0.86, 0.875, 0.89,
  0.9, 1,
];
const IRREGULAR_VALUES = [
  1, 1, 0.08, 1, 1, 1, 1, 0.08, 1, 1, 1, 1, 0.08, 1, 1,
];

/** Independent eye group that blinks on its own loop. */
export function BlinkGroup({
  children,
  duration = 4.6,
  delay = 0,
  pattern = "steady",
}: {
  children: ReactNode;
  duration?: number;
  delay?: number;
  /** "irregular" gives uneven blink spacing for livelier characters. */
  pattern?: "steady" | "irregular";
}) {
  const reduceMotion = useReducedMotion();
  const irregular = pattern === "irregular";

  return (
    <motion.g
      data-layer="eyelids"
      style={CENTER_STYLE}
      animate={
        reduceMotion
          ? undefined
          : { scaleY: irregular ? IRREGULAR_VALUES : STEADY_VALUES }
      }
      transition={{
        duration,
        times: irregular ? IRREGULAR_TIMES : STEADY_TIMES,
        repeat: Infinity,
        repeatDelay: irregular ? 0.4 : 0.9,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.g>
  );
}

interface EyeProps {
  cx: number;
  cy: number;
  r?: number;
  palette: MascotPalette;
  /** Resting pupil offset, in user units. */
  look?: { x?: number; y?: number };
  blink?: { duration?: number; delay?: number; pattern?: "steady" | "irregular" };
  /** Optional motion values in [-1, 1] that steer the pupil smoothly. */
  lookX?: MotionValue<number>;
  lookY?: MotionValue<number>;
}

/** Reusable hand-drawn eye: cream disc, pupil and glints, with its own blink. */
export function MascotEye({
  cx,
  cy,
  r = 10,
  palette,
  look = { x: 2, y: 2 },
  blink,
  lookX,
  lookY,
}: EyeProps) {
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const reach = r * 0.42;
  const pupilX = useTransform(
    lookX ?? fallbackX,
    (value) => cx + (look.x ?? 0) + value * reach,
  );
  const pupilY = useTransform(
    lookY ?? fallbackY,
    (value) => cy + (look.y ?? 0) + value * reach,
  );

  return (
    <BlinkGroup
      duration={blink?.duration}
      delay={blink?.delay}
      pattern={blink?.pattern}
    >
      <g data-layer="eyes">
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={palette.eye}
          stroke={palette.outline}
          strokeWidth={4.2}
        />
      </g>
      <motion.g data-layer="pupils" style={{ x: pupilX, y: pupilY }}>
        <circle cx={0} cy={0} r={r * 0.46} fill={palette.pupil} />
        <circle cx={-r * 0.18} cy={-r * 0.22} r={r * 0.19} fill={palette.light} />
        <circle cx={r * 0.18} cy={r * 0.16} r={r * 0.09} fill={palette.light} />
      </motion.g>
    </BlinkGroup>
  );
}
