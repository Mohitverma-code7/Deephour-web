"use client";

import { motion } from "framer-motion";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  floatVariants,
  limbVariants,
  mascotPalettes,
  spinVariants,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";

const float = floatVariants({ duration: 3.8, lift: 6, hoverLift: -15 });

const tickRing = spinVariants(18, 1.4);

const armLeft = limbVariants({ rest: 0, swing: 10, duration: 3.4, hoverRaise: 64 });
const armRight = limbVariants({ rest: 0, swing: -10, duration: 3.4, hoverRaise: -64 });
const legLeft = limbVariants({ rest: 0, swing: 6, duration: 3.2, hoverRaise: 20 });
const legRight = limbVariants({ rest: 0, swing: -6, duration: 3.2, hoverRaise: -20 });

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Dot — a patient clock orb with a slowly turning tick ring. */
export function DotMascot({ tone = "light", className }: MascotProps) {
  const p = mascotPalettes[tone];

  return (
    <MascotShell label="Dot, the patient clock orb" tone={tone} className={className}>
      <motion.g style={FLOAT_STYLE} variants={float}>
        {/* orbiting tick ring */}
        <motion.g
          style={{ transformBox: "view-box", transformOrigin: "100px 110px" }}
          variants={tickRing}
        >
          <circle
            cx={100}
            cy={110}
            r={64}
            fill="none"
            stroke={p.soft}
            strokeWidth={3}
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <circle cx={100} cy={46} r={6} fill={p.accent} stroke={p.outline} strokeWidth={3.5} />
        </motion.g>

        {/* legs */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legLeft}>
          <path
            d="M88 154 C 86 166 88 174 84 180"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={80} cy={182} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legRight}>
          <path
            d="M112 154 C 114 166 112 174 117 180"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={121} cy={182} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>

        {/* arms */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "92% 25%" }} variants={armLeft}>
          <path
            d="M58 121 C 44 124 34 116 30 104"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "8% 25%" }} variants={armRight}>
          <path
            d="M142 121 C 156 124 166 116 170 104"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>

        {/* body */}
        <path
          d="M100 63 C 127 61 147 82 146 110 C 147 138 126 158 100 158 C 72 159 53 138 54 110 C 54 82 74 64 100 63 Z"
          fill={p.body}
          stroke={p.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {/* dial mark on the chest */}
        <circle
          cx={100}
          cy={141}
          r={9}
          fill="none"
          stroke={p.light}
          strokeOpacity={0.5}
          strokeWidth={3}
          strokeDasharray="1 5"
        />
        <path d="M100 141 L 102 136" stroke={p.light} strokeOpacity={0.8} strokeWidth={3} strokeLinecap="round" />

        {/* face */}
        <MascotEye cx={85} cy={99} r={10} palette={p} blink={{ duration: 5.4, delay: 0.9 }} />
        <MascotEye cx={115} cy={99} r={10} palette={p} blink={{ duration: 5.4, delay: 0.9 }} />
        <path
          d="M91 118 Q 100 127 109 118"
          fill="none"
          stroke={p.outline}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      </motion.g>
    </MascotShell>
  );
}
