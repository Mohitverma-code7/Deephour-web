"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import {
  FLOAT_STYLE,
  MascotShell,
  mascotPalettes,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const WAKE_TIMES = [0, 0.55, 0.58, 0.7, 0.74, 0.78, 1];

const sleepFloat: Variants = {
  idle: {
    y: [0, -2, 0, -5, -1, 0],
    scaleY: [1, 1.03, 1, 1.06, 1.01, 1],
    transition: {
      duration: 14,
      times: [0, 0.25, 0.55, 0.62, 0.7, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: {
    y: -6,
    scaleX: 1.02,
    scaleY: 1.02,
    transition: { type: "spring", stiffness: 240, damping: 14 },
  },
  tap: {
    y: -2,
    scaleY: 0.96,
    transition: { type: "spring", stiffness: 380, damping: 16 },
  },
};

/** Horizontal scoot toward the right while awake. */
const rightScoot: Variants = {
  idle: { x: 0, transition: { type: "spring", stiffness: 260, damping: 24 } },
  hover: { x: 44, transition: { type: "spring", stiffness: 260, damping: 17 } },
  tap: { x: 40, transition: { type: "spring", stiffness: 380, damping: 16 } },
};

const closedEyes: Variants = {
  idle: {
    opacity: [1, 1, 0, 0, 0, 1, 1],
    transition: {
      duration: 14,
      times: WAKE_TIMES,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { opacity: 0, transition: { duration: 0.18 } },
  tap: { opacity: 0, transition: { duration: 0.18 } },
};

const openEyes: Variants = {
  idle: {
    opacity: [0, 0, 1, 1, 1, 0, 0],
    transition: {
      duration: 14,
      times: WAKE_TIMES,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { opacity: 1, transition: { duration: 0.18 } },
  tap: { opacity: 1, transition: { duration: 0.18 } },
};

const zzzVisibility: Variants = {
  idle: {
    opacity: [0.9, 0.9, 0, 0, 0, 0.9, 0.9],
    transition: {
      duration: 14,
      times: WAKE_TIMES,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { opacity: 0, transition: { duration: 0.2 } },
  tap: { opacity: 0, transition: { duration: 0.2 } },
};

const armRest = "M62 136 C 58 146 60 154 68 160";
const armRestRight = "M138 134 C 142 144 140 152 132 158";

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Sleepyhead — a peaceful peach bean with a tiny pillow. */
export function Sleepyhead({ tone = "light", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("sleepyhead");
  const p = mascotPalettes[tone];
  const bodyColor = tone === "dark" ? p.body : p.peach;
  const bodyShadow = tone === "dark" ? "#c9a25c" : "#b97d5f";

  return (
    <MascotShell
      label="Sleepyhead, a peaceful napping bean"
      tone={tone}
      active={active}
      interactive
      className={cn(
        "pointer-events-auto",
        mobileClass(config.mobile),
        className,
      )}
    >
      <motion.g style={FLOAT_STYLE} variants={active ? sleepFloat : undefined}>
        <motion.g variants={active ? rightScoot : undefined}>
          {/* pillow */}
          <motion.g
            data-layer="pillow"
            variants={{ idle: {}, hover: { y: -2 }, tap: {} }}
          >
            <path
              d="M46 158 C 44 148 56 142 70 144 L 132 146 C 146 146 156 154 156 164 C 156 176 144 184 130 184 L 68 184 C 54 184 44 172 46 158 Z"
              fill={p.cream}
              stroke={p.outline}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            <path
              d="M62 166 C 80 170 120 170 140 164"
              fill="none"
              stroke={p.soft}
              strokeOpacity={0.5}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </motion.g>

          {/* breathing body */}
          <g data-layer="body">
            <path
              d="M98 74 C 125 73 147 90 148 116 C 150 142 130 163 99 164 C 70 165 47 144 46 117 C 45 90 70 75 98 74 Z"
              fill={bodyColor}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M64 146 C 80 160 122 162 140 142 C 132 158 116 164 99 164 C 82 164 70 158 64 146 Z"
              fill={bodyShadow}
              fillOpacity={0.32}
            />
            <path
              d="M72 100 C 78 86 92 78 108 76"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.35}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </g>

          {/* arms resting on the pillow */}
          <g data-layer="arms">
            <path
              d={armRest}
              fill="none"
              stroke={p.outline}
              strokeWidth={10.5}
              strokeLinecap="round"
            />
            <path
              d={armRest}
              fill="none"
              stroke={bodyColor}
              strokeWidth={5.4}
              strokeLinecap="round"
            />
            <path
              d={armRestRight}
              fill="none"
              stroke={p.outline}
              strokeWidth={10.5}
              strokeLinecap="round"
            />
            <path
              d={armRestRight}
              fill="none"
              stroke={bodyColor}
              strokeWidth={5.4}
              strokeLinecap="round"
            />
          </g>

          {/* relaxed feet */}
          <g data-layer="legs">
            <ellipse
              cx={112}
              cy={170}
              rx={11}
              ry={7}
              fill={p.accent}
              stroke={p.outline}
              strokeWidth={4.2}
            />
            <ellipse
              cx={132}
              cy={168}
              rx={11}
              ry={7}
              fill={p.accent}
              stroke={p.outline}
              strokeWidth={4.2}
            />
          </g>

          {/* closed eyes */}
          <motion.g
            data-layer="eyelids"
            style={{ opacity: 1 }}
            variants={active ? closedEyes : undefined}
          >
            <path
              d="M73 117 C 78 124 88 124 93 116"
              fill="none"
              stroke={p.outline}
              strokeWidth={4.6}
              strokeLinecap="round"
            />
            <path
              d="M108 115 C 113 122 123 122 128 114"
              fill="none"
              stroke={p.outline}
              strokeWidth={4.6}
              strokeLinecap="round"
            />
          </motion.g>

          {/* open eyes during the brief wake-up */}
          <motion.g
            data-layer="eyes"
            style={{ opacity: 0 }}
            variants={active ? openEyes : undefined}
          >
            <ellipse
              cx={84}
              cy={114}
              rx={9.5}
              ry={10.5}
              fill={p.eye}
              stroke={p.outline}
              strokeWidth={4.2}
            />
            <circle cx={85} cy={116} r={4.2} fill={p.pupil} />
            <circle cx={83.8} cy={114.2} r={1.6} fill={p.light} />
            <ellipse
              cx={120}
              cy={112}
              rx={9.5}
              ry={10.5}
              fill={p.eye}
              stroke={p.outline}
              strokeWidth={4.2}
            />
            <circle cx={121} cy={114} r={4.2} fill={p.pupil} />
            <circle cx={119.8} cy={112.2} r={1.6} fill={p.light} />
          </motion.g>

          {/* cheeks and soft smile */}
          <g data-layer="cheeks">
            <ellipse
              cx={66}
              cy={135}
              rx={9}
              ry={5.4}
              fill={p.cream}
              fillOpacity={0.6}
            />
            <ellipse
              cx={136}
              cy={132}
              rx={9}
              ry={5.4}
              fill={p.cream}
              fillOpacity={0.6}
            />
          </g>
          <g data-layer="mouth">
            <path
              d="M92 137 C 97 143 107 143 112 136"
              fill="none"
              stroke={p.outline}
              strokeWidth={4.2}
              strokeLinecap="round"
            />
          </g>

          {/* drifting z symbols */}
          <motion.g
            data-layer="zzz"
            style={{ opacity: 0.9 }}
            variants={active ? zzzVisibility : undefined}
            fill="none"
            stroke={p.soft}
            strokeWidth={3.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {[
              { x: 146, y: 58, s: 1, delay: 0 },
              { x: 160, y: 38, s: 0.78, delay: 0.48 },
              { x: 172, y: 22, s: 0.58, delay: 0.96 },
            ].map((z) => (
              <motion.g
                key={z.x}
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -9, -14], opacity: [0, 1, 0] }
                }
                transition={{
                  duration: 3.6,
                  times: [0, 0.45, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: z.delay,
                }}
              >
                <g transform={`translate(${z.x} ${z.y}) scale(${z.s})`}>
                  <path d="M0 0 H12 L0 12 H12" />
                </g>
              </motion.g>
            ))}
          </motion.g>
        </motion.g>
      </motion.g>
    </MascotShell>
  );
}
