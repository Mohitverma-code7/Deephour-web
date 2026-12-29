"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type ButterflyPhase = "arrive" | "landed" | "depart" | "chase" | "shrug";

interface ButterflyProps {
  phase: ButterflyPhase;
  className?: string;
  reducedMotion?: boolean;
}

/**
 * A tiny hand-inked butterfly. Flight and wing flaps use independent loops.
 * It is positioned relative to the character that owns the sequence.
 */
export function Butterfly({ phase, className, reducedMotion = false }: ButterflyProps) {
  const flight = (() => {
    if (phase === "arrive") {
      return {
        x: 0,
        y: 0,
        opacity: 1,
        rotate: 0,
        transition: { duration: reducedMotion ? 0.3 : 1.05, ease: "easeOut" as const },
      };
    }
    if (phase === "landed") {
      return {
        x: reducedMotion ? 0 : [0, -2, 1, 2, 0],
        y: reducedMotion ? 0 : [0, -1, 0, -1, 0],
        opacity: 1,
        rotate: reducedMotion ? 0 : [0, 2.5, 0, -2.5, 0],
        transition: {
          duration: 1.5,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut" as const,
        },
      };
    }
    if (phase === "depart") {
      return {
        x: 95,
        y: -56,
        opacity: 1,
        rotate: 8,
        transition: { duration: reducedMotion ? 0.3 : 0.8, ease: "easeInOut" as const },
      };
    }
    if (phase === "chase") {
      return {
        x: reducedMotion ? 90 : [82, 104, 82],
        y: reducedMotion ? -54 : [-52, -70, -52],
        opacity: 1,
        rotate: reducedMotion ? 4 : [5, -5, 5],
        transition: {
          duration: 1.05,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut" as const,
        },
      };
    }
    return {
      x: 150,
      y: -122,
      opacity: 0,
      rotate: 14,
      transition: { duration: reducedMotion ? 0.25 : 1.1, ease: "easeIn" as const },
    };
  })();

  return (
    <div
      className={cn("pointer-events-none absolute z-20 w-7 sm:w-8", className)}
      aria-hidden="true"
    >
      <motion.div
        initial={{ x: 195, y: -88, opacity: 0, rotate: -12 }}
        animate={flight}
        className="origin-center"
      >
        <svg viewBox="0 0 64 52" className="block h-auto w-full overflow-visible">
          <g transform="translate(32 27)">
            {/* left wing */}
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "100% 60%" }}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleX: [1, 0.34, 1], rotate: [0, -6, 0] }
              }
              transition={{ duration: 0.36, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M-1 -3 C-9 -19 -26 -20 -27 -7 C-28 2 -19 9 -10 8 C-16 12 -18 18 -11 20 C-5 21 -1 15 0 8 Z"
                fill="#e6c98f"
                stroke="#151714"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              <circle cx={-15} cy={-7} r={3.4} fill="#dda8ac" stroke="#151714" strokeWidth={1.4} />
              <path d="M-20 1 C-16 3 -12 4 -8 4" fill="none" stroke="#151714" strokeOpacity={0.45} strokeWidth={1.4} strokeLinecap="round" />
            </motion.g>
            {/* right wing */}
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "0% 60%" }}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleX: [1, 0.38, 1], rotate: [0, 6, 0] }
              }
              transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut", delay: 0.05 }}
            >
              <path
                d="M1 -3 C9 -20 27 -19 28 -6 C28 3 19 9 10 8 C16 12 18 18 11 20 C5 21 1 15 0 8 Z"
                fill="#dda8ac"
                stroke="#151714"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              <circle cx={16} cy={-7} r={3.4} fill="#f4efe2" stroke="#151714" strokeWidth={1.4} />
              <path d="M21 1 C17 3 13 4 9 4" fill="none" stroke="#151714" strokeOpacity={0.45} strokeWidth={1.4} strokeLinecap="round" />
            </motion.g>
            {/* body, head and antennae */}
            <path d="M0 -8 C3 -5 3 6 0 12 C-3 6 -3 -5 0 -8 Z" fill="#254d3a" stroke="#151714" strokeWidth={2.2} />
            <circle cx={0} cy={-10} r={4.2} fill="#254d3a" stroke="#151714" strokeWidth={2.2} />
            <path d="M-1.5 -13 C-3 -18 -6 -20 -8 -19 M1.5 -13 C3 -18 6 -20 8 -19" fill="none" stroke="#151714" strokeWidth={1.6} strokeLinecap="round" />
            <circle cx={-1.5} cy={-11} r={0.8} fill="#f4efe2" />
            <circle cx={1.5} cy={-11} r={0.8} fill="#f4efe2" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
