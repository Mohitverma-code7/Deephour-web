"use client";

import { motion, useMotionValue, type Variants } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import {
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  mascotPalettes,
  spinVariants,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";
import { useMascot } from "@/components/landing/mascots/mascot-provider";
import { mobileClass } from "@/lib/mascot-config";

const PERIOD = 16;
const SPRING = { type: "spring" as const, stiffness: 280, damping: 12 };
const wheelSpin = spinVariants(0.55, 0.32);

function smoothStep(p: number) {
  return p * p * (3 - 2 * p);
}

interface MascotProps {
  tone?: MascotTone;
  className?: string;
}

/** Skater — an energetic little rider on a tiny skateboard. */
export function Skater({ tone = "light", className }: MascotProps) {
  const { config, active, reducedMotion } = useMascot("skater");
  const p = mascotPalettes[tone];

  const rootRef = useRef<HTMLDivElement>(null);
  const riderRef = useRef<HTMLDivElement>(null);

  const travelX = useMotionValue(0);
  const hopY = useMotionValue(0);
  const facing = useMotionValue(1);
  const lean = useMotionValue(0);

  const armLeft: Variants = {
    idle: { rotate: [-14, 12, -14], transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" } },
    hover: { rotate: 58, transition: SPRING },
    tap: { rotate: 32 },
  };
  const armRight: Variants = {
    idle: { rotate: [14, -12, 14], transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" } },
    hover: { rotate: -58, transition: SPRING },
    tap: { rotate: -32 },
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reducedMotion) {
      travelX.set(0);
      hopY.set(0);
      facing.set(1);
      lean.set(0);
      return;
    }
    if (!active) return;

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    function tick(now: number) {
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      elapsed += dt;

      const rootEl = rootRef.current;
      if (!rootEl) return;
      const containerWidth = rootEl.clientWidth;
      const size = riderRef.current?.offsetWidth ?? 96;
      const maxX = Math.max(0, containerWidth - size);

      const periodMs = (PERIOD / Math.max(0.2, config.speed)) * 1000;
      const phase = (elapsed % periodMs) / periodMs;
      const outbound = phase < 0.5;
      const local = outbound ? phase / 0.5 : 1 - (phase - 0.5) / 0.5;
      const eased = smoothStep(local);
      const x = eased * maxX;

      const direction = outbound ? 1 : -1;
      const speedNorm = (6 * local * (1 - local)) / 1.5;
      const flip = Math.tanh(direction * speedNorm * 3.5);

      // Two small ollie hops per loop and a brief wobble.
      const hop =
        -24 * Math.exp(-Math.pow((phase - 0.2) / 0.028, 2)) -
        20 * Math.exp(-Math.pow((phase - 0.7) / 0.028, 2));
      const wobble =
        Math.exp(-Math.pow((phase - 0.42) / 0.05, 2)) * Math.sin((phase - 0.42) * 190) * 7 +
        Math.exp(-Math.pow((phase - 0.92) / 0.05, 2)) * Math.sin((phase - 0.92) * 190) * 7;

      travelX.set(x);
      hopY.set(hop + (hop < -2 ? -4 : 0));
      facing.set(flip);
      lean.set(flip * 6 + wobble);

      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reducedMotion, config.speed, travelX, hopY, facing, lean]);

  const bodyColor = tone === "dark" ? p.body : p.soft;

  return (
    <div ref={rootRef} className={cn("relative h-28 w-full", mobileClass(config.mobile), className)}>
      <motion.div
        ref={riderRef}
        style={{ x: travelX, y: hopY, scaleX: facing, rotate: lean, transformOrigin: "50% 100%" }}
        className="pointer-events-auto absolute bottom-0 left-0 w-20 will-change-transform sm:w-24"
      >
        <MascotShell label="Skater, an energetic little skateboarder" tone={tone} active={active} className="w-full">
          <g style={FLOAT_STYLE}>
            {/* arms out for balance */}
            <motion.g data-layer="arm-left" style={{ transformBox: "fill-box", transformOrigin: "90% 50%" }} variants={active ? armLeft : undefined}>
              <path d="M66 116 C 52 114 42 106 36 94" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
              <path d="M66 116 C 52 114 42 106 36 94" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
              <circle cx={35} cy={93} r={6.5} fill={p.peach} stroke={p.outline} strokeWidth={4} />
            </motion.g>
            <motion.g data-layer="arm-right" style={{ transformBox: "fill-box", transformOrigin: "10% 50%" }} variants={active ? armRight : undefined}>
              <path d="M134 116 C 148 114 158 106 164 94" fill="none" stroke={p.outline} strokeWidth={10} strokeLinecap="round" />
              <path d="M134 116 C 148 114 158 106 164 94" fill="none" stroke={bodyColor} strokeWidth={5} strokeLinecap="round" />
              <circle cx={165} cy={93} r={6.5} fill={p.peach} stroke={p.outline} strokeWidth={4} />
            </motion.g>

            {/* bent legs on the board */}
            <g data-layer="legs">
              <path d="M88 140 C 84 154 84 160 80 166" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
              <path d="M88 140 C 84 154 84 160 80 166" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
              <ellipse cx={78} cy={168} rx={11} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
              <path d="M112 140 C 116 154 116 160 122 166" fill="none" stroke={p.outline} strokeWidth={10.5} strokeLinecap="round" />
              <path d="M112 140 C 116 154 116 160 122 166" fill="none" stroke={bodyColor} strokeWidth={5.2} strokeLinecap="round" />
              <ellipse cx={124} cy={168} rx={11} ry={6} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
            </g>

            {/* board with spinning wheels */}
            <g data-layer="accessories">
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                variants={active ? wheelSpin : undefined}
              >
                <circle cx={68} cy={182} r={8} fill={p.cream} stroke={p.outline} strokeWidth={4} />
                <path d="M64 182 H 72 M68 178 V 186" stroke={p.outline} strokeWidth={2.6} strokeLinecap="round" />
              </motion.g>
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
                variants={active ? wheelSpin : undefined}
              >
                <circle cx={132} cy={182} r={8} fill={p.cream} stroke={p.outline} strokeWidth={4} />
                <path d="M128 182 H 136 M132 178 V 186" stroke={p.outline} strokeWidth={2.6} strokeLinecap="round" />
              </motion.g>
              <path
                d="M48 174 C 62 170 138 170 152 172 C 160 173 162 178 154 180 C 138 184 62 184 48 180 C 42 178 42 175 48 174 Z"
                fill={p.accent}
                stroke={p.outline}
                strokeWidth={4.4}
                strokeLinejoin="round"
              />
            </g>

            {/* body */}
            <g data-layer="body">
              <path
                d="M100 76 C 123 75 138 91 138 112 C 138 134 122 148 100 148 C 78 148 62 134 62 112 C 62 91 77 77 100 76 Z"
                fill={bodyColor}
                stroke={p.outline}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              <path
                d="M76 136 C 87 144 113 144 125 135 C 119 143 110 148 100 148 C 90 148 82 143 76 136 Z"
                fill={p.outline}
                fillOpacity={0.2}
              />
            </g>

            {/* cap */}
            <g data-layer="accessories">
              <path d="M82 80 C 82 68 91 61 104 62 C 115 63 121 71 120 82 Z" fill={p.peach} stroke={p.outline} strokeWidth={4.2} strokeLinejoin="round" />
              <path d="M118 78 C 130 75 140 77 145 82" fill="none" stroke={p.outline} strokeWidth={5.2} strokeLinecap="round" />
            </g>

            {/* face */}
            <g data-layer="cheeks">
              <ellipse cx={74} cy={126} rx={8} ry={4.6} fill={p.cream} fillOpacity={0.5} />
              <ellipse cx={128} cy={124} rx={8} ry={4.6} fill={p.cream} fillOpacity={0.5} />
            </g>
            <MascotEye cx={87} cy={108} r={10} palette={p} look={{ x: 2.4, y: 1 }} blink={{ duration: 4.6, delay: 0.3 }} />
            <MascotEye cx={114} cy={106} r={9.5} palette={p} look={{ x: 2.4, y: 1 }} blink={{ duration: 4.6, delay: 0.3 }} />
            <g data-layer="mouth">
              <path d="M92 124 C 98 132 110 132 116 122" fill="none" stroke={p.outline} strokeWidth={4.2} strokeLinecap="round" />
            </g>
          </g>
        </MascotShell>
      </motion.div>
    </div>
  );
}
