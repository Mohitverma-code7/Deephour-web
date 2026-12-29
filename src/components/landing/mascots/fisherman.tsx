"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  floatVariants,
  mascotPalettes,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const float = floatVariants({ duration: 4.6, lift: 3, hoverLift: -8 });
const SPRING = { type: "spring" as const, stiffness: 260, damping: 12 };

const rodSwing: Variants = {
  idle: {
    rotate: [0, -2.5, 0, 4, -1.5, 0, 0],
    transition: {
      duration: 9,
      times: [0, 0.16, 0.34, 0.46, 0.58, 0.72, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: 6, transition: SPRING },
  tap: { rotate: -3, transition: SPRING },
};

const legLeft: Variants = {
  idle: { rotate: [-6, 7, -6], transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: 14, transition: SPRING },
  tap: { rotate: 6 },
};
const legRight: Variants = {
  idle: { rotate: [6, -7, 6], transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: -14, transition: SPRING },
  tap: { rotate: -6 },
};

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Fisherman — a patient sitter with a small rod and a quiet line. */
export function Fisherman({ tone = "light", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("fisherman");
  const p = mascotPalettes[tone];
  const bodyColor = tone === "dark" ? p.body : p.body;

  return (
    <MascotShell
      label="Fisherman, a patient character swinging a fishing rod"
      tone={tone}
      active={active}
      className={cn(mobileClass(config.mobile), className)}
    >
      <motion.g style={FLOAT_STYLE} variants={active ? float : undefined}>
        {/* fishing rod, line and bobber */}
        <motion.g
          data-layer="accessories"
          style={{ transformBox: "fill-box", transformOrigin: "18% 74%" }}
          variants={active ? rodSwing : undefined}
        >
          <path
            d="M88 122 C 118 104 148 76 170 46"
            fill="none"
            stroke={p.outline}
            strokeWidth={4.6}
            strokeLinecap="round"
          />
          <path
            d="M166 50 C 162 74 172 112 168 150"
            fill="none"
            stroke={p.soft}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <motion.g
            animate={
              active && !reducedMotion
                ? { y: [0, 0, 4, 0, 0, 7, 0], rotate: [0, 0, 8, 0, 0, -10, 0] }
                : undefined
            }
            transition={{ duration: 7.5, times: [0, 0.42, 0.5, 0.58, 0.74, 0.82, 1], repeat: Infinity, ease: "easeInOut" }}
            style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}
          >
            <circle cx={168} cy={154} r={5.5} fill={p.peach} stroke={p.outline} strokeWidth={3.2} />
            <circle cx={168} cy={154} r={2} fill={p.cream} />
          </motion.g>
        </motion.g>

        {/* dangling legs */}
        <motion.g data-layer="leg-left" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legLeft : undefined}>
          <path d="M68 148 C 66 160 67 168 62 175" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
          <path d="M68 148 C 66 160 67 168 62 175" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
          <ellipse cx={59} cy={179} rx={10} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
        </motion.g>
        <motion.g data-layer="leg-right" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legRight : undefined}>
          <path d="M90 148 C 92 160 91 168 97 175" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
          <path d="M90 148 C 92 160 91 168 97 175" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
          <ellipse cx={101} cy={179} rx={10} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
        </motion.g>

        {/* arm holding the rod */}
        <g data-layer="arm-right">
          <path d="M92 120 C 94 118 92 116 92 114" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M92 120 C 94 118 92 116 92 114" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
          <circle cx={92} cy={113} r={6.5} fill={p.peach} stroke={p.outline} strokeWidth={4} />
        </g>
        <g data-layer="arm-left">
          <path d="M52 120 C 40 126 32 122 27 112" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M52 120 C 40 126 32 122 27 112" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
          <circle cx={26} cy={111} r={6.5} fill={p.peach} stroke={p.outline} strokeWidth={4} />
        </g>

        {/* body */}
        <g data-layer="body">
          <path
            d="M78 78 C 101 77 116 92 115 114 C 114 138 98 154 77 154 C 56 154 43 138 43 115 C 43 93 57 79 78 78 Z"
            fill={bodyColor}
            stroke={p.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M54 140 C 65 151 90 152 103 138 C 97 147 87 154 77 154 C 66 154 59 148 54 140 Z"
            fill={p.outline}
            fillOpacity={0.22}
          />
        </g>

        {/* straw hat */}
        <g data-layer="accessories">
          <path
            d="M60 82 C 60 68 67 61 78 60 C 89 61 96 68 96 82 Z"
            fill={p.accent}
            stroke={p.outline}
            strokeWidth={4.4}
            strokeLinejoin="round"
          />
          <ellipse cx={78} cy={82} rx={31} ry={7} fill={p.accent} stroke={p.outline} strokeWidth={4.4} />
        </g>

        {/* face */}
        <g data-layer="cheeks">
          <ellipse cx={58} cy={128} rx={7.5} ry={4.4} fill={p.cream} fillOpacity={0.38} />
          <ellipse cx={99} cy={126} rx={7.5} ry={4.4} fill={p.cream} fillOpacity={0.38} />
        </g>
        <MascotEye cx={65} cy={110} r={9.5} palette={p} look={{ x: 2.4, y: 1 }} blink={{ duration: 5.6, delay: 0.8 }} />
        <MascotEye cx={90} cy={108} r={9} palette={p} look={{ x: 2.4, y: 1 }} blink={{ duration: 5.6, delay: 0.8 }} />
        <g data-layer="mouth">
          <path d="M68 126 C 73 133 83 133 88 124" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
        </g>
      </motion.g>
    </MascotShell>
  );
}
