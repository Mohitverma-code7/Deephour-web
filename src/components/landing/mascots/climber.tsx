"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import {
  MascotEye,
  MascotShell,
  mascotPalettes,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 12 };

const swing: Variants = {
  idle: {
    rotate: [-5, 5, -5],
    transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
  },
  hover: { rotate: 8, transition: SPRING },
  tap: { rotate: -4, transition: SPRING },
};

const climbOffset = [0, -14, 0, 16, 0];
const climbTimes = [0, 0.2, 0.5, 0.75, 1];

const climbBody: Variants = {
  idle: {
    y: climbOffset,
    transition: { duration: 12, times: climbTimes, repeat: Infinity, ease: "easeInOut" },
  },
  hover: { y: -18, transition: SPRING },
  tap: { y: -6, transition: SPRING },
};

const ropeLengths = [
  "M100 0 L100 88",
  "M100 0 L100 74",
  "M100 0 L100 88",
  "M100 0 L100 104",
  "M100 0 L100 88",
];

const legLeft: Variants = {
  idle: { rotate: [-8, 8, -8], transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: 18, transition: SPRING },
  tap: { rotate: 6 },
};
const legRight: Variants = {
  idle: { rotate: [8, -8, 8], transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: -18, transition: SPRING },
  tap: { rotate: -6 },
};

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Climber — a small adventurer hanging and climbing on a rope. */
export function Climber({ tone = "light", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("climber");
  const p = mascotPalettes[tone];
  const bodyColor = tone === "dark" ? p.body : p.soft;

  return (
    <MascotShell
      label="Climber, a little adventurer hanging on a rope"
      tone={tone}
      active={active}
      viewBox="0 0 200 200"
      className={cn(mobileClass(config.mobile), className)}
    >
      <motion.g
        data-layer="character"
        style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
        variants={active ? swing : undefined}
      >
        {/* rope */}
        <motion.g data-layer="accessories">
          <motion.path
            d="M100 0 L100 88"
            fill="none"
            stroke={p.outline}
            strokeWidth={4.6}
            strokeLinecap="round"
            animate={
              active && !reducedMotion
                ? { d: ropeLengths }
                : undefined
            }
            transition={{ duration: 12, times: climbTimes, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>

        <motion.g variants={active ? climbBody : undefined}>
          {/* legs */}
          <motion.g data-layer="leg-left" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legLeft : undefined}>
            <path d="M92 142 C 90 152 91 160 86 167" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M92 142 C 90 152 91 160 86 167" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={82} cy={171} rx={9} ry={5.5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>
          <motion.g data-layer="leg-right" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legRight : undefined}>
            <path d="M108 142 C 110 152 109 160 114 167" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M108 142 C 110 152 109 160 114 167" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={118} cy={171} rx={9} ry={5.5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </motion.g>

          {/* arms up on the rope */}
          <g data-layer="arms">
            <path d="M82 108 C 82 98 86 92 94 88" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M82 108 C 82 98 86 92 94 88" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
            <path d="M118 108 C 118 98 114 92 106 88" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
            <path d="M118 108 C 118 98 114 92 106 88" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
            <circle cx={94} cy={87} r={6.5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
            <circle cx={106} cy={87} r={6.5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
          </g>

          {/* body */}
          <g data-layer="body">
            <path
              d="M100 84 C 120 83 132 98 131 116 C 130 136 117 150 100 150 C 83 150 70 136 69 116 C 68 98 80 85 100 84 Z"
              fill={bodyColor}
              stroke={p.outline}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M78 138 C 88 146 112 146 122 137 C 116 145 108 150 100 150 C 91 150 84 145 78 138 Z"
              fill={p.outline}
              fillOpacity={0.2}
            />
          </g>

          {/* cap */}
          <g data-layer="accessories">
            <path
              d="M82 88 C 82 78 90 72 102 73 C 112 74 118 80 118 88 Z"
              fill={p.accent}
              stroke={p.outline}
              strokeWidth={4.2}
              strokeLinejoin="round"
            />
          </g>

          {/* face */}
          <g data-layer="cheeks">
            <ellipse cx={76} cy={128} rx={7} ry={4.2} fill={p.cream} fillOpacity={0.45} />
            <ellipse cx={124} cy={127} rx={7} ry={4.2} fill={p.cream} fillOpacity={0.45} />
          </g>
          <MascotEye cx={88} cy={112} r={9} palette={p} look={{ x: 1, y: 2.4 }} blink={{ duration: 4.8, delay: 0.5 }} />
          <MascotEye cx={114} cy={111} r={8.5} palette={p} look={{ x: 1, y: 2.4 }} blink={{ duration: 4.8, delay: 0.5 }} />
          <g data-layer="mouth">
            <path d="M92 128 C 97 134 106 134 111 127" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
          </g>
        </motion.g>
      </motion.g>
    </MascotShell>
  );
}
