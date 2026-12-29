"use client";

import { motion } from "framer-motion";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  floatVariants,
  limbVariants,
  mascotPalettes,
  swayVariants,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";

const float = floatVariants({ duration: 3.7, lift: 6, hoverLift: -14 });

const leafSway = swayVariants({ rest: 0, swing: 10, duration: 3.6, hoverAngle: 28 });
const leafSmallSway = swayVariants({ rest: 0, swing: -8, duration: 4.2, hoverAngle: -22 });

const armLeft = limbVariants({ rest: 0, swing: 9, duration: 3.2, hoverRaise: 68 });
const armRight = limbVariants({ rest: 0, swing: -9, duration: 3.2, hoverRaise: -68 });
const legLeft = limbVariants({ rest: 0, swing: 7, duration: 2.9, hoverRaise: 22 });
const legRight = limbVariants({ rest: 0, swing: -7, duration: 2.9, hoverRaise: -22 });

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Sprout — a gentle pear-shaped leaf head that sways and hops. */
export function SproutMascot({ tone = "light", className }: MascotProps) {
  const p = mascotPalettes[tone];

  return (
    <MascotShell label="Sprout, the swaying leaf character" tone={tone} className={className}>
      <motion.g style={FLOAT_STYLE} variants={float}>
        {/* legs */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legLeft}>
          <path
            d="M88 166 C 86 176 87 182 82 187"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={78} cy={188} rx={9} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legRight}>
          <path
            d="M112 166 C 114 176 113 182 119 186"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={123} cy={187} rx={9} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>

        {/* arms */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "94% 30%" }} variants={armLeft}>
          <path
            d="M64 130 C 48 136 38 128 32 116"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "6% 30%" }} variants={armRight}>
          <path
            d="M136 130 C 152 136 162 128 168 116"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>

        {/* leaves */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }} variants={leafSway}>
          <path
            d="M100 68 C 96 50 103 32 124 24 C 128 44 118 62 100 68 Z"
            fill={p.accent}
            stroke={p.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path
            d="M103 64 C 107 52 112 42 119 32"
            fill="none"
            stroke={p.outline}
            strokeOpacity={0.45}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "60% 100%" }} variants={leafSmallSway}>
          <path
            d="M98 68 C 86 62 78 48 80 34 C 94 42 102 54 98 68 Z"
            fill={p.soft}
            stroke={p.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </motion.g>

        {/* body */}
        <path
          d="M100 68 C 121 71 136 95 135 122 C 134 151 119 170 100 170 C 80 170 64 152 62 124 C 60 95 78 71 100 68 Z"
          fill={p.body}
          stroke={p.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M78 152 C 88 163 114 163 124 151"
          fill="none"
          stroke={p.light}
          strokeOpacity={0.22}
          strokeWidth={6}
          strokeLinecap="round"
        />

        {/* face */}
        <MascotEye cx={84} cy={113} r={9.5} palette={p} blink={{ duration: 4.9, delay: 1.2 }} />
        <MascotEye cx={116} cy={113} r={9.5} palette={p} blink={{ duration: 4.9, delay: 1.2 }} />
        <circle cx={68} cy={130} r={3} fill={p.accent} />
        <circle cx={132} cy={130} r={3} fill={p.accent} />
        <circle cx={75} cy={136} r={2} fill={p.accent} />
        <circle cx={125} cy={136} r={2} fill={p.accent} />
        <path
          d="M88 130 Q 100 142 112 130"
          fill="none"
          stroke={p.outline}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </motion.g>
    </MascotShell>
  );
}
