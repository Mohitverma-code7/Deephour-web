"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  mascotPalettes,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 14 };

const waveArm: Variants = {
  idle: {
    rotate: [0, 0, -58, -72, -56, 0, 0],
    transition: {
      duration: 12,
      times: [0, 0.16, 0.24, 0.3, 0.36, 0.44, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: -78, transition: SPRING },
  tap: { rotate: -50, transition: SPRING },
};

const idleArm: Variants = {
  idle: { rotate: [-4, 6, -4], transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: 10, transition: SPRING },
  tap: { rotate: 4 },
};

const bodyPeek: Variants = {
  idle: {
    y: [88, 0, 0, 0, 88, 88],
    transition: {
      duration: 12,
      times: [0, 0.12, 0.3, 0.42, 0.52, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { y: -2, transition: SPRING },
  tap: { y: 10, transition: SPRING },
};

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Shy Companion — a warm yellow bean who peeks out and waves. */
export function ShyCompanion({ tone = "dark", className }: MascotProps) {
  const { config, active } = useMascot("shyCompanion");
  const p = mascotPalettes[tone];
  const bodyColor = tone === "dark" ? p.body : p.accent;

  return (
    <motion.div
      className={cn(
        mobileClass(config.mobile),
        "pointer-events-auto flex h-full w-full items-end justify-center",
        className,
      )}
      variants={active ? bodyPeek : undefined}
      initial={false}
      whileHover={active ? "hover" : undefined}
      whileTap={active ? "tap" : undefined}
    >
      <MascotShell
        label="Shy Companion"
        tone={tone}
        active={active}
        className="w-20 sm:w-24"
      >
        <motion.g style={FLOAT_STYLE} variants={{ idle: {}, hover: {}, tap: {} }}>
          {/* tiny arms */}
          <motion.g
            data-layer="arm-left"
            style={{ transformBox: "fill-box", transformOrigin: "90% 20%" }}
            variants={active ? idleArm : undefined}
          >
            <path d="M58 126 C 46 130 38 126 34 116" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M58 126 C 46 130 38 126 34 116" fill="none" stroke={bodyColor} strokeWidth={4.8} strokeLinecap="round" />
            <circle cx={33} cy={115} r={6.5} fill={bodyColor} stroke={p.outline} strokeWidth={3.8} />
          </motion.g>
          <motion.g
            data-layer="arm-right"
            style={{ transformBox: "fill-box", transformOrigin: "10% 20%" }}
            variants={active ? waveArm : undefined}
          >
            <path d="M142 126 C 156 130 164 124 168 112" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M142 126 C 156 130 164 124 168 112" fill="none" stroke={bodyColor} strokeWidth={4.8} strokeLinecap="round" />
            <circle cx={169} cy={111} r={6.5} fill={bodyColor} stroke={p.outline} strokeWidth={3.8} />
          </motion.g>

          {/* body */}
          <g data-layer="body">
            <path
              d="M100 72 C 124 71 141 88 141 111 C 141 134 124 150 100 150 C 76 150 59 134 59 111 C 59 88 76 73 100 72 Z"
              fill={bodyColor}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M73 138 C 84 147 116 147 128 137 C 121 147 111 150 100 150 C 89 150 79 146 73 138 Z"
              fill={p.outline}
              fillOpacity={0.16}
            />
            <path
              d="M81 92 C 87 83 98 78 110 77"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.4}
              strokeWidth={4.6}
              strokeLinecap="round"
            />
          </g>

          {/* cheeks */}
          <g data-layer="cheeks">
            <ellipse cx={72} cy={128} rx={8.5} ry={5} fill={p.peach} fillOpacity={0.7} />
            <ellipse cx={128} cy={128} rx={8.5} ry={5} fill={p.peach} fillOpacity={0.7} />
          </g>

          {/* large curious eyes */}
          <MascotEye
            cx={86}
            cy={108}
            r={13}
            palette={p}
            look={{ x: -1.5, y: 1.5 }}
            blink={{ duration: 4.4, delay: 0.5 }}
          />
          <MascotEye
            cx={116}
            cy={106}
            r={12.5}
            palette={p}
            look={{ x: -1.5, y: 1.5 }}
            blink={{ duration: 4.4, delay: 0.5 }}
          />

          <g data-layer="mouth">
            <path
              d="M92 128 C 97 134 106 134 111 127"
              fill="none"
              stroke={p.outline}
              strokeWidth={4.2}
              strokeLinecap="round"
            />
          </g>
        </motion.g>
      </MascotShell>
    </motion.div>
  );
}
