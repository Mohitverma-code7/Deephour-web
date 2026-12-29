"use client";

import { motion, useReducedMotion, type MotionValue, type Variants } from "framer-motion";
import {
  CENTER_STYLE,
  FLOAT_STYLE,
  MascotEye,
  MascotShell,
  floatVariants,
  limbVariants,
  mascotPalettes,
  spinVariants,
  type MascotTone,
} from "@/components/landing/mascots/mascot-shell";

const BLADE_PATH = "M5 -2.7 C 15 -11 30 -12.5 41 -3.6 C 42 5 27 12 5 2.7 Z";

const float = floatVariants({ duration: 3.1, lift: 7, hoverLift: -16 });
const floatFlying = floatVariants({ duration: 2.7, lift: 5, hoverLift: -12 });

/** The rotor never stops: steady idle spin, a little faster on hover. */
const rotorSpin = spinVariants(1.5, 0.8);

const armLeftIdle = limbVariants({ rest: 0, swing: 8, duration: 2.8, hoverRaise: 72 });
const armRightIdle = limbVariants({ rest: 0, swing: -8, duration: 2.8, hoverRaise: -72 });
const legLeftIdle = limbVariants({ rest: 0, swing: 9, duration: 2.4, hoverRaise: 26 });
const legRightIdle = limbVariants({ rest: 0, swing: -9, duration: 2.4, hoverRaise: -26 });

const springHover = { type: "spring" as const, stiffness: 280, damping: 10 };

/* In flight the arms swing gently and now and then wave. */
const armLeftFlight: Variants = {
  idle: {
    rotate: [-6, 8, -5, 60, 72, 58, 28, -6, -6],
    transition: {
      duration: 9,
      times: [0, 0.12, 0.28, 0.4, 0.46, 0.52, 0.6, 0.7, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: 74, transition: springHover },
  tap: { rotate: 48, transition: springHover },
};

const armRightFlight: Variants = {
  idle: {
    rotate: [6, -8, 6, 6, -60, -74, -58, -26, 6],
    transition: {
      duration: 9.6,
      times: [0, 0.12, 0.26, 0.5, 0.58, 0.64, 0.7, 0.78, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: -74, transition: springHover },
  tap: { rotate: -48, transition: springHover },
};

/* Dangling legs drift with momentum and kick now and then. */
const legLeftFlight: Variants = {
  idle: {
    rotate: [-8, 8, -8, -8, 22, 8, -8, -8],
    transition: {
      duration: 8.2,
      times: [0, 0.18, 0.36, 0.5, 0.58, 0.66, 0.76, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: 26, transition: springHover },
  tap: { rotate: 12, transition: springHover },
};

const legRightFlight: Variants = {
  idle: {
    rotate: [8, -8, 8, 8, -22, -8, 8, 8],
    transition: {
      duration: 8.8,
      times: [0, 0.18, 0.36, 0.5, 0.58, 0.66, 0.76, 1],
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  hover: { rotate: -26, transition: springHover },
  tap: { rotate: -12, transition: springHover },
};

interface MascotProps {
  tone?: MascotTone;
  className?: string;
  /** Adds flight behaviours: waving, kicking, irregular blinks and grin pulses. */
  flying?: boolean;
  /** When false, idle loops pause (for offscreen use). */
  active?: boolean;
  /** Motion values in [-1, 1] that steer the pupils. */
  lookX?: MotionValue<number>;
  lookY?: MotionValue<number>;
}

/** Pip — a round, friendly forest bean with a three-blade helicopter rotor. */
export function PipMascot({
  tone = "light",
  className,
  flying = false,
  active = true,
  lookX,
  lookY,
}: MascotProps) {
  const p = mascotPalettes[tone];
  const reduceMotion = useReducedMotion();

  const armLeft = flying ? armLeftFlight : armLeftIdle;
  const armRight = flying ? armRightFlight : armRightIdle;
  const legLeft = flying ? legLeftFlight : legLeftIdle;
  const legRight = flying ? legRightFlight : legRightIdle;

  const bodyShade = tone === "dark" ? "#c9a25c" : "#1c3a2a";
  const armOriginLeft = "90% 55%";
  const armOriginRight = "10% 55%";
  const legOriginLeft = "75% 4%";
  const legOriginRight = "22% 4%";

  return (
    <MascotShell
      label="Pip, the bouncy propeller bean"
      tone={tone}
      className={className}
      active={active}
    >
      <motion.g data-layer="character" style={FLOAT_STYLE} variants={flying ? floatFlying : float}>
        {/* flexible arms with cream mittens */}
        <motion.g
          data-layer="arm-left"
          style={{ transformBox: "fill-box", transformOrigin: armOriginLeft }}
          variants={armLeft}
        >
          <path
            d="M58 124 C 43 131 29 128 20 115"
            fill="none"
            stroke={p.outline}
            strokeWidth={11.5}
            strokeLinecap="round"
          />
          <path
            d="M58 124 C 43 131 29 128 20 115"
            fill="none"
            stroke={p.body}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={19} cy={113} r={8.5} fill={p.cream} stroke={p.outline} strokeWidth={4.2} />
          <circle cx={16.6} cy={110.6} r={2.1} fill={p.light} fillOpacity={0.7} />
        </motion.g>
        <motion.g
          data-layer="arm-right"
          style={{ transformBox: "fill-box", transformOrigin: armOriginRight }}
          variants={armRight}
        >
          <path
            d="M142 124 C 157 131 171 128 180 115"
            fill="none"
            stroke={p.outline}
            strokeWidth={11.5}
            strokeLinecap="round"
          />
          <path
            d="M142 124 C 157 131 171 128 180 115"
            fill="none"
            stroke={p.body}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={181} cy={113} r={8.5} fill={p.cream} stroke={p.outline} strokeWidth={4.2} />
          <circle cx={178.6} cy={110.6} r={2.1} fill={p.light} fillOpacity={0.7} />
        </motion.g>

        {/* tiny dangling legs and earthy yellow shoes */}
        <motion.g
          data-layer="leg-left"
          style={{ transformBox: "fill-box", transformOrigin: legOriginLeft }}
          variants={legLeft}
        >
          <path
            d="M86 162 C 85 170 84 175 80 180"
            fill="none"
            stroke={p.outline}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M86 162 C 85 170 84 175 80 180"
            fill="none"
            stroke={p.body}
            strokeWidth={5.6}
            strokeLinecap="round"
          />
          <g data-layer="shoes">
            <ellipse cx={79} cy={185} rx={12} ry={7.5} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
            <path
              d="M70 184 C 74 181.5 83 181.5 87 184"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.55}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </g>
        </motion.g>
        <motion.g
          data-layer="leg-right"
          style={{ transformBox: "fill-box", transformOrigin: legOriginRight }}
          variants={legRight}
        >
          <path
            d="M115 162 C 116 170 118 175 122 180"
            fill="none"
            stroke={p.outline}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M115 162 C 116 170 118 175 122 180"
            fill="none"
            stroke={p.body}
            strokeWidth={5.6}
            strokeLinecap="round"
          />
          <g data-layer="shoes">
            <ellipse cx={123} cy={185} rx={12} ry={7.5} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
            <path
              d="M114 184 C 118 181.5 127 181.5 131 184"
              fill="none"
              stroke={p.light}
              strokeOpacity={0.55}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </g>
        </motion.g>

        {/* rounded organic body */}
        <g data-layer="body">
          <path
            d="M100 59 C 131 58 155 79 157 110 C 159 143 137 171 100 172 C 65 172 42 146 44 112 C 46 81 70 60 100 59 Z"
            fill={p.body}
            stroke={p.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        </g>

        {/* soft highlight and a quiet shade at the base */}
        <g data-layer="body-highlights">
          <path
            d="M68 94 C 74 76 90 66 110 64"
            fill="none"
            stroke={p.light}
            strokeOpacity={0.2}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <ellipse
            cx={79}
            cy={81}
            rx={8.5}
            ry={5.5}
            transform="rotate(-36 79 81)"
            fill={p.light}
            fillOpacity={0.16}
          />
          <path
            d="M64 144 C 80 164 123 164 141 141 C 134 159 118 170 100 170 C 83 170 70 161 64 144 Z"
            fill={bodyShade}
            fillOpacity={0.5}
          />
        </g>

        {/* warm cream cheeks */}
        <g data-layer="cheeks">
          <ellipse cx={61} cy={131} rx={9.5} ry={5.8} fill="#f3e7cf" fillOpacity={0.7} />
          <ellipse cx={139} cy={129} rx={9.5} ry={5.8} fill="#f3e7cf" fillOpacity={0.7} />
        </g>

        <MascotEye
          cx={80}
          cy={107}
          r={14}
          palette={p}
          look={{ x: 1.4, y: 2 }}
          lookX={lookX}
          lookY={lookY}
          blink={
            flying
              ? { duration: 6.8, delay: 0.3, pattern: "irregular" }
              : { duration: 4.2, delay: 0.4 }
          }
        />
        <MascotEye
          cx={120}
          cy={105}
          r={13.5}
          palette={p}
          look={{ x: 1.4, y: 2 }}
          lookX={lookX}
          lookY={lookY}
          blink={
            flying
              ? { duration: 6.8, delay: 0.3, pattern: "irregular" }
              : { duration: 4.2, delay: 0.4 }
          }
        />

        <motion.g
          data-layer="mouth"
          style={{ transformBox: "fill-box", transformOrigin: "50% 15%" }}
          animate={
            flying && !reduceMotion ? { scaleY: [1, 1, 1.32, 1.28, 1, 1] } : undefined
          }
          transition={
            flying
              ? {
                  duration: 8.6,
                  times: [0, 0.55, 0.6, 0.66, 0.72, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                }
              : undefined
          }
        >
          <path
            d="M86 131 C 92 142 108 142 115 130"
            fill="none"
            stroke={p.outline}
            strokeWidth={4.8}
            strokeLinecap="round"
          />
        </motion.g>

        {/* rotor: shaft, three rounded blades and hub */}
        <g data-layer="propeller-shaft">
          <path
            d="M100 69 L 100 55"
            fill="none"
            stroke={p.outline}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d="M100 69 L 100 55"
            fill="none"
            stroke={p.cream}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
        <g transform="translate(100 50) scale(1 0.62)">
          <motion.g data-layer="propeller-blades" style={CENTER_STYLE} variants={rotorSpin}>
            {[0, 120, 240].map((angle) => (
              <path
                key={angle}
                transform={`rotate(${angle})`}
                d={BLADE_PATH}
                fill={p.accent}
                stroke={p.outline}
                strokeWidth={4.2}
                strokeLinejoin="round"
              />
            ))}
          </motion.g>
          <g data-layer="propeller-hub">
            <circle cx={0} cy={0} r={9.5} fill={p.accent} stroke={p.outline} strokeWidth={4.2} />
            <circle cx={0} cy={0} r={3.8} fill={p.cream} stroke={p.outline} strokeWidth={2.4} />
          </g>
        </g>
      </motion.g>
    </MascotShell>
  );
}
