"use client";

import { motion } from "framer-motion";

export type ParticleKind = "dust" | "botanical" | "stars";

interface CharacterParticlesProps {
  kind: ParticleKind;
  active: boolean;
  /** Changing this number replays a one-shot burst. */
  burstKey?: number;
  cx?: number;
  cy?: number;
  count?: number;
  spread?: number;
  scale?: number;
  loop?: boolean;
  /** 1 trails to the right, -1 trails to the left. */
  direction?: 1 | -1;
  pattern?: "radial" | "trail";
}

const DUST_FILL = "#f4efe2";
const DUST_STROKE = "#5e6259";
const LEAF_FILL = "#91a58a";
const LEAF_DARK = "#254d3a";
const STAR_FILL = "#e6c98f";
const STAR_STROKE = "#254d3a";

/**
 * Lightweight SVG particle group. Every particle moves with transforms and
 * opacity only, so it stays cheap inside the character SVGs.
 */
export function CharacterParticles({
  kind,
  active,
  burstKey = 0,
  cx = 100,
  cy = 100,
  count = 5,
  spread = 26,
  scale = 1,
  loop = false,
  direction = -1,
  pattern = "radial",
}: CharacterParticlesProps) {
  const items = Array.from({ length: count }, (_, index) => {
    const seed = (index + 1) * 1.618;
    const wave = Math.sin(seed * 5.1);
    const wave2 = Math.cos(seed * 3.7);
    if (pattern === "trail") {
      return {
        dx: direction * (spread * (0.35 + index * 0.3)),
        dy: -4 + wave2 * spread * 0.22,
        duration: 0.62 + (index % 3) * 0.14,
        delay: index * 0.07,
        rotate: wave * 24,
        size: scale * (0.72 + (index % 2) * 0.24),
      };
    }
    const angle = (index / count) * Math.PI * 2 + 0.45;
    const radius = spread * (0.72 + Math.abs(wave) * 0.38);
    return {
      dx: Math.cos(angle) * radius,
      dy: Math.sin(angle) * radius - 6,
      duration: 0.9 + (index % 3) * 0.18,
      delay: index * 0.055,
      rotate: wave * 35,
      size: scale * (0.75 + (index % 2) * 0.2),
    };
  });

  return (
    <g aria-hidden="true" pointerEvents="none" transform={`translate(${cx} ${cy})`}>
      {items.map((item, index) => {
        const key = `${burstKey}-${index}`;
        const motionState = active
          ? {
              opacity: [0, 0.9, 0],
              x: [0, item.dx],
              y: [0, item.dy],
              rotate: [0, item.rotate],
              scale: [0.5, item.size, item.size * 0.82],
            }
          : {
              opacity: 0,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 0.5,
            };
        return (
          <motion.g
            key={key}
            initial={false}
            animate={motionState}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: active && loop ? Infinity : 0,
              repeatDelay: loop ? 0.12 : 0,
              ease: "easeOut",
            }}
          >
            {kind === "dust" && (
              <path
                d="M-4 0 C-6 -4 -1 -7 2 -4 C6 -5 8 0 4 2 C3 6 -3 5 -4 0 Z"
                fill={DUST_FILL}
                stroke={DUST_STROKE}
                strokeOpacity={0.55}
                strokeWidth={1.4}
                strokeLinejoin="round"
              />
            )}
            {kind === "botanical" && (
              <path
                d="M0 0 C-5 -3 -6 -9 -1 -11 C4 -9 4 -3 0 0 Z"
                fill={LEAF_FILL}
                stroke={LEAF_DARK}
                strokeWidth={1.4}
                strokeLinejoin="round"
              />
            )}
            {kind === "stars" && (
              <path
                d="M0 -7 L1.8 -2.2 L7 0 L1.8 2.2 L0 7 L-1.8 2.2 L-7 0 L-1.8 -2.2 Z"
                fill={STAR_FILL}
                stroke={STAR_STROKE}
                strokeWidth={1.4}
                strokeLinejoin="round"
              />
            )}
          </motion.g>
        );
      })}
    </g>
  );
}
