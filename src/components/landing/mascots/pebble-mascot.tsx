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

const float = floatVariants({ duration: 3.4, lift: 5, hoverLift: -13 });

const haloSpin = spinVariants(8, 0.9);

const armLeft = limbVariants({ rest: 0, swing: 12, duration: 2.2, hoverRaise: 60 });
const armRight = limbVariants({ rest: 0, swing: -12, duration: 2.2, hoverRaise: -60 });
const footLeft = limbVariants({ rest: 0, swing: 8, duration: 2.2, hoverRaise: 16 });
const footRight = limbVariants({ rest: 0, swing: -8, duration: 2.2, hoverRaise: -16 });

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Pebble — a shy little rock with a spinning antenna halo. */
export function PebbleMascot({ tone = "light", className }: MascotProps) {
  const p = mascotPalettes[tone];

  return (
    <MascotShell label="Pebble, the shy rock with a spinning antenna" tone={tone} className={className}>
      <motion.g style={FLOAT_STYLE} variants={float}>
        {/* feet */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={footLeft}>
          <ellipse cx={84} cy={168} rx={13} ry={8} fill={p.accent} stroke={p.outline} strokeWidth={4.5} />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={footRight}>
          <ellipse cx={116} cy={168} rx={13} ry={8} fill={p.accent} stroke={p.outline} strokeWidth={4.5} />
        </motion.g>

        {/* arms */}
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "92% 25%" }} variants={armLeft}>
          <path
            d="M62 132 C 48 138 38 132 32 120"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>
        <motion.g style={{ transformBox: "fill-box", transformOrigin: "8% 25%" }} variants={armRight}>
          <path
            d="M140 132 C 154 138 164 132 170 120"
            fill="none"
            stroke={p.outline}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </motion.g>

        {/* antenna */}
        <path d="M101 90 C 100 80 101 70 100 62" fill="none" stroke={p.outline} strokeWidth={5} strokeLinecap="round" />
        <motion.g style={{ transformBox: "view-box", transformOrigin: "100px 52px" }} variants={haloSpin}>
          <circle
            cx={100}
            cy={52}
            r={15}
            fill="none"
            stroke={p.soft}
            strokeWidth={3}
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
          <circle cx={100} cy={37} r={4.5} fill={p.accent} stroke={p.outline} strokeWidth={3} />
        </motion.g>
        <circle cx={100} cy={52} r={9} fill={p.accent} stroke={p.outline} strokeWidth={4} />

        {/* body */}
        <path
          d="M62 142 C 58 112 76 89 102 87 C 130 85 149 110 146 140 C 144 158 124 168 100 168 C 76 168 64 160 62 142 Z"
          fill={p.body}
          stroke={p.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M80 154 C 90 161 114 161 124 152"
          fill="none"
          stroke={p.light}
          strokeOpacity={0.22}
          strokeWidth={5}
          strokeLinecap="round"
        />

        {/* face */}
        <MascotEye cx={84} cy={122} r={10.5} palette={p} blink={{ duration: 3.8, delay: 0.2 }} />
        <MascotEye cx={116} cy={122} r={10.5} palette={p} blink={{ duration: 3.8, delay: 0.2 }} />
        <ellipse cx={68} cy={138} rx={6} ry={4} fill={p.accent} fillOpacity={0.85} />
        <ellipse cx={132} cy={138} rx={6} ry={4} fill={p.accent} fillOpacity={0.85} />
        <path
          d="M94 142 Q 100 146 106 142"
          fill="none"
          stroke={p.outline}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </motion.g>
    </MascotShell>
  );
}
