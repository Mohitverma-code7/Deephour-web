"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useEffect } from "react";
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

const float = floatVariants({ duration: 4.1, lift: 5, hoverLift: -12 });

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Thinker — a calm reader with round glasses and a tiny open book. */
export function Thinker({ tone = "light", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("thinker");
  const p = mascotPalettes[tone];
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const bodyColor = tone === "dark" ? p.body : p.sage;
  const speed = Math.max(0.2, config.speed);

  useEffect(() => {
    if (reducedMotion || !active) return;
    const scan = animate(lookX, [-0.7, 0.65, -0.65, 0.7, 0], {
      duration: 6.4 / speed,
      times: [0, 0.22, 0.44, 0.66, 0.86],
      repeat: Infinity,
      ease: "easeInOut",
    });
    const glance = animate(lookY, [0.5, 0.5, -0.35, -0.35, 0.5], {
      duration: 10 / speed,
      times: [0, 0.55, 0.63, 0.78, 1],
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => {
      scan.stop();
      glance.stop();
    };
  }, [active, reducedMotion, speed, lookX, lookY]);

  return (
    <MascotShell
      label="Thinker, a calm reader with a book"
      tone={tone}
      active={active}
      className={cn(mobileClass(config.mobile), className)}
    >
      <motion.g style={FLOAT_STYLE} variants={active ? float : undefined}>
        {/* arms holding the book */}
        <g data-layer="arm-left">
          <path d="M60 120 C 52 130 56 142 68 144" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M60 120 C 52 130 56 142 68 144" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
        </g>
        <g data-layer="arm-right">
          <path d="M140 120 C 148 130 144 142 132 144" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
          <path d="M140 120 C 148 130 144 142 132 144" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* feet */}
        <g data-layer="legs">
          <ellipse cx={86} cy={170} rx={10} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
          <ellipse cx={116} cy={170} rx={10} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
        </g>

        {/* body */}
        <g data-layer="body">
          <path
            d="M100 68 C 125 67 141 84 140 108 C 139 136 122 158 100 158 C 78 158 61 136 60 108 C 59 84 75 69 100 68 Z"
            fill={bodyColor}
            stroke={p.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M74 144 C 86 153 116 153 128 142 C 121 152 111 158 100 158 C 88 158 80 152 74 144 Z"
            fill={p.outline}
            fillOpacity={0.2}
          />
          <path
            d="M80 88 C 86 79 97 74 110 74"
            fill="none"
            stroke={p.light}
            strokeOpacity={0.35}
            strokeWidth={4.6}
            strokeLinecap="round"
          />
        </g>

        {/* face */}
        <g data-layer="cheeks">
          <ellipse cx={68} cy={132} rx={7.5} ry={4.4} fill={p.cream} fillOpacity={0.5} />
          <ellipse cx={132} cy={130} rx={7.5} ry={4.4} fill={p.cream} fillOpacity={0.5} />
        </g>
        <MascotEye
          cx={84}
          cy={106}
          r={8.5}
          palette={p}
          look={{ x: 0, y: 0 }}
          lookX={active && !reducedMotion ? lookX : undefined}
          lookY={active && !reducedMotion ? lookY : undefined}
          blink={{ duration: 5.4, delay: 0.9 }}
        />
        <MascotEye
          cx={116}
          cy={106}
          r={8.5}
          palette={p}
          look={{ x: 0, y: 0 }}
          lookX={active && !reducedMotion ? lookX : undefined}
          lookY={active && !reducedMotion ? lookY : undefined}
          blink={{ duration: 5.4, delay: 0.9 }}
        />
        {/* round glasses */}
        <g data-layer="accessories" fill="none" stroke={p.outline} strokeWidth={3.6}>
          <circle cx={84} cy={106} r={13.5} />
          <circle cx={116} cy={106} r={13.5} />
          <path d="M97.5 104 C 99.5 102 100.5 102 102.5 104" strokeLinecap="round" />
        </g>
        <g data-layer="mouth">
          <path d="M94 123 C 98 128 103 128 106 122" fill="none" stroke={p.outline} strokeWidth={4} strokeLinecap="round" />
        </g>

        {/* open book */}
        <g data-layer="accessories">
          <path
            d="M100 136 C 88 127 72 126 58 130 L 62 158 C 75 154 88 154 100 162 Z"
            fill={p.cream}
            stroke={p.outline}
            strokeWidth={4.2}
            strokeLinejoin="round"
          />
          <path
            d="M100 136 C 112 127 128 126 142 130 L 138 158 C 125 154 112 154 100 162 Z"
            fill={p.cream}
            stroke={p.outline}
            strokeWidth={4.2}
            strokeLinejoin="round"
          />
          <path d="M100 138 L 100 160" stroke={p.outline} strokeWidth={3.4} strokeLinecap="round" />
          <path
            d="M70 138 C 80 136 90 138 96 142 M70 146 C 80 144 90 146 96 150 M104 142 C 110 138 120 136 130 138 M104 150 C 110 146 120 144 130 146"
            fill="none"
            stroke={p.soft}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </g>

        {/* turning page */}
        <motion.g
          data-layer="accessories"
          style={{ transformBox: "fill-box", transformOrigin: "0% 50%" }}
          animate={
            active && !reducedMotion
              ? { scaleX: [1, 1, -0.1, 1, 1], opacity: [0, 1, 1, 0, 0] }
              : undefined
          }
          transition={{
            duration: 9 / speed,
            times: [0, 0.62, 0.67, 0.73, 0.8],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path
            d="M100 136 C 112 127 128 126 142 130 L 138 158 C 125 154 112 154 100 162 Z"
            fill={p.cream}
            stroke={p.soft}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
        </motion.g>
      </motion.g>
    </MascotShell>
  );
}
