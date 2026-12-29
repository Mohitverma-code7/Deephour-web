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

const float = floatVariants({ duration: 4.6, lift: 8, hoverLift: -18 });

const starOrbit = spinVariants(13, 1.0);

const armWave = limbVariants({ rest: 0, swing: 8, duration: 4, hoverRaise: 60 });
const armRest = limbVariants({ rest: 0, swing: -6, duration: 4, hoverRaise: -58 });
const legLeft = limbVariants({ rest: 0, swing: 6, duration: 3.6, hoverRaise: 18 });
const legRight = limbVariants({ rest: 0, swing: -6, duration: 3.6, hoverRaise: -18 });

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Crescent — a sleepy moon with an orbiting star. */
export function CrescentMascot({ tone = "light", className }: MascotProps) {
  const p = mascotPalettes[tone];

  return (
    <MascotShell label="Crescent, the sleepy moon with an orbiting star" tone={tone} className={className}>
      <motion.g style={FLOAT_STYLE} variants={float}>
        {/* orbiting star and dotted path */}
        <motion.g
          style={{ transformBox: "view-box", transformOrigin: "102px 112px" }}
          variants={starOrbit}
        >
          <circle
            cx={102}
            cy={112}
            r={66}
            fill="none"
            stroke={p.soft}
            strokeOpacity={0.7}
            strokeWidth={2.5}
            strokeDasharray="1 10"
            strokeLinecap="round"
          />
          <path
            d="M162 42 L 166 52 L 176 56 L 166 60 L 162 70 L 158 60 L 148 56 L 158 52 Z"
            fill={p.accent}
            stroke={p.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </motion.g>

        {/* legs */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legLeft}>
          <path
            d="M96 160 C 95 170 96 178 91 183"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={87} cy={185} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={legRight}>
          <path
            d="M116 152 C 118 164 117 172 122 177"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse cx={126} cy={179} rx={8} ry={5} fill={p.accent} stroke={p.outline} strokeWidth={4} />
        </motion.g>

        {/* arms */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "88% 20%" }} variants={armWave}>
          <path
            d="M68 112 C 54 108 44 100 40 88"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "20% 25%" }} variants={armRest}>
          <path
            d="M120 140 C 134 146 146 142 152 132"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>

        {/* crescent body */}
        <path
          d="M118 64 C 74 66 50 98 60 132 C 68 158 96 172 130 158 C 106 150 88 128 92 104 C 95 86 106 72 118 64 Z"
          fill={p.body}
          stroke={p.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M72 132 C 80 146 96 154 112 156"
          fill="none"
          stroke={p.light}
          strokeOpacity={0.22}
          strokeWidth={5}
          strokeLinecap="round"
        />

        {/* face */}
        <MascotEye cx={80} cy={108} r={8.5} palette={p} blink={{ duration: 6.4, delay: 1.8 }} />
        <MascotEye cx={104} cy={106} r={8.5} palette={p} blink={{ duration: 6.4, delay: 1.8 }} />
        <path
          d="M84 126 Q 92 133 100 125"
          fill="none"
          stroke={p.outline}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </motion.g>
    </MascotShell>
  );
}
