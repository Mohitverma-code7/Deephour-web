"use client";

import { animate, motion, useMotionValue, type Variants } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/cn";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  floatVariants,
  mascotPalettes,
  swayVariants,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const float = floatVariants({ duration: 4.4, lift: 8, hoverLift: -16 });
const balloonSway = swayVariants({ rest: 0, swing: 6, duration: 4.8, hoverAngle: 13 });
const armLeftIdle: Variants = {
  idle: { rotate: [-6, 8, -6], transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } },
  hover: { rotate: 58, transition: { type: "spring" as const, stiffness: 260, damping: 11 } },
  tap: { rotate: 36 },
};
const legSway: Variants = {
  idle: {
    rotate: [-8, 8, -8],
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
  hover: { rotate: 20, transition: { type: "spring" as const, stiffness: 280, damping: 12 } },
  tap: { rotate: 8 },
};
const legSwayOpposite: Variants = {
  idle: {
    rotate: [8, -8, 8],
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
  hover: { rotate: -20, transition: { type: "spring" as const, stiffness: 280, damping: 12 } },
  tap: { rotate: -8 },
};

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Dreamer — a soft little cloud-mate holding a warm balloon. */
export function Dreamer({ tone = "dark", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("dreamer");
  const p = mascotPalettes[tone];
  const lookY = useMotionValue(0);

  useEffect(() => {
    if (reducedMotion || !active || config.interaction <= 0) return;
    const controls = animate(lookY, [-0.5, -0.5, 0.25, 0.25, -0.5], {
      duration: 9 / Math.max(0.2, config.speed),
      times: [0, 0.5, 0.62, 0.78, 1],
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [active, reducedMotion, config.interaction, config.speed, lookY]);

  const bodyColor = tone === "dark" ? p.soft : p.cream;
  const balloonColor = tone === "dark" ? p.peach : p.accent;

  return (
    <MascotShell
      label="Dreamer, a soft cloud character holding a balloon"
      tone={tone}
      active={active}
      className={cn(mobileClass(config.mobile), className)}
    >
      <motion.g style={FLOAT_STYLE} variants={active ? float : undefined}>
        {/* balloon and string (sways from the hand) */}
        <motion.g
          data-layer="accessories"
          style={{ transformBox: "fill-box", transformOrigin: "16% 94%" }}
          variants={active ? balloonSway : undefined}
        >
          <path
            d="M120 108 C 126 98 134 86 146 76"
            fill="none"
            stroke={p.soft}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
          <path
            d="M146 76 C 158 76 172 62 170 46 C 168 30 154 22 142 26 C 130 30 126 44 132 58 C 136 68 142 74 146 76 Z"
            fill={balloonColor}
            stroke={p.outline}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <path
            d="M146 76 L 143 84 L 150 83 Z"
            fill={balloonColor}
            stroke={p.outline}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
          <ellipse cx={140} cy={40} rx={6} ry={9} transform="rotate(-24 140 40)" fill={p.light} fillOpacity={0.35} />
        </motion.g>

        {/* dangling legs */}
        <motion.g data-layer="leg-left" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legSway : undefined}>
          <path d="M78 150 C 76 160 77 166 72 171" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M78 150 C 76 160 77 166 72 171" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
          <ellipse cx={68} cy={175} rx={9} ry={5.5} fill={balloonColor} stroke={p.outline} strokeWidth={4} />
        </motion.g>
        <motion.g data-layer="leg-right" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }} variants={active ? legSwayOpposite : undefined}>
          <path d="M102 152 C 104 162 103 168 108 173" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M102 152 C 104 162 103 168 108 173" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
          <ellipse cx={112} cy={177} rx={9} ry={5.5} fill={balloonColor} stroke={p.outline} strokeWidth={4} />
        </motion.g>

        {/* left arm */}
        <motion.g data-layer="arm-left" style={{ transformBox: "fill-box", transformOrigin: "85% 25%" }} variants={active ? armLeftIdle : undefined}>
          <path d="M62 118 C 48 122 38 118 32 108" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
          <path d="M62 118 C 48 122 38 118 32 108" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
          <circle cx={31} cy={107} r={7} fill={balloonColor} stroke={p.outline} strokeWidth={4} />
        </motion.g>
        {/* right arm holds the string */}
        <g data-layer="arm-right">
          <path d="M112 120 C 118 114 120 110 120 106" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
          <path d="M112 120 C 118 114 120 110 120 106" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
          <circle cx={120} cy={105} r={7} fill={balloonColor} stroke={p.outline} strokeWidth={4} />
        </g>

        {/* body */}
        <g data-layer="body">
          <path
            d="M86 76 C 110 74 130 90 131 114 C 132 140 114 158 87 159 C 62 160 44 140 44 115 C 44 91 63 78 86 76 Z"
            fill={bodyColor}
            stroke={p.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M60 142 C 74 154 108 156 124 140 C 117 153 102 159 87 159 C 72 159 64 152 60 142 Z"
            fill={p.outline}
            fillOpacity={0.16}
          />
          <path
            d="M66 98 C 72 88 84 82 98 80"
            fill="none"
            stroke={p.light}
            strokeOpacity={tone === "dark" ? 0.4 : 0.5}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>

        {/* face */}
        <g data-layer="cheeks">
          <ellipse cx={62} cy={128} rx={8.5} ry={5} fill={tone === "dark" ? p.peach : p.cream} fillOpacity={0.7} />
          <ellipse cx={112} cy={126} rx={8.5} ry={5} fill={tone === "dark" ? p.peach : p.cream} fillOpacity={0.7} />
        </g>
        <MascotEye
          cx={76}
          cy={110}
          r={11}
          palette={p}
          look={{ x: 1, y: -2 }}
          lookY={active && !reducedMotion ? lookY : undefined}
          blink={{ duration: 5.8, delay: 0.7 }}
        />
        <MascotEye
          cx={104}
          cy={108}
          r={10.5}
          palette={p}
          look={{ x: 1, y: -2 }}
          lookY={active && !reducedMotion ? lookY : undefined}
          blink={{ duration: 5.8, delay: 0.7 }}
        />
        <g data-layer="mouth">
          <path
            d="M80 130 C 86 138 96 138 102 129"
            fill="none"
            stroke={p.outline}
            strokeWidth={4.3}
            strokeLinecap="round"
          />
        </g>
      </motion.g>
    </MascotShell>
  );
}
