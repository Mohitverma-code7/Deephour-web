"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface HandwrittenSpeechBubbleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tail?: "bottom" | "bottom-right";
}

/** A small hand-inked speech bubble, not a generic tooltip. */
export function HandwrittenSpeechBubble({
  children,
  className,
  delay = 0,
  tail = "bottom",
}: HandwrittenSpeechBubbleProps) {
  return (
    <div className={cn("pointer-events-none absolute z-30", className)} aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.9, rotate: -3 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.6 }}
        exit={{ opacity: 0, y: 5, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
        className="relative w-max max-w-[9.5rem] rounded-[19px_22px_17px_24px/22px_17px_24px_18px] border-[1.5px] border-ink/80 bg-paper-bright px-3 py-2 text-center font-serif text-[0.8rem] italic leading-[1.25] text-ink shadow-[2px_3px_0_rgba(21,23,20,0.12)]"
      >
        {children}
        <svg
          viewBox="0 0 20 16"
          className={cn(
            "absolute h-3.5 w-4 overflow-visible text-paper-bright",
            tail === "bottom" ? "-bottom-3 left-1/2 -translate-x-1/2" : "-bottom-3 right-4",
          )}
          aria-hidden="true"
        >
          <path
            d="M2 1 C5 6 8 10 11 15 C11 10 13 5 18 1"
            fill="currentColor"
            stroke="#151714"
            strokeOpacity={0.8}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <path d="M5 2 C7 6 9 8 11 11" fill="none" stroke="currentColor" strokeWidth={2.4} />
        </svg>
      </motion.div>
    </div>
  );
}

interface HandwrittenSignProps {
  children: ReactNode;
  className?: string;
}

/** A physical cardboard sign on a little wooden stick. */
export function HandwrittenSign({ children, className }: HandwrittenSignProps) {
  return (
    <div className={cn("pointer-events-none absolute z-30", className)} aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: 4, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, rotate: -1.8, scale: 1 }}
        exit={{ opacity: 0, y: 12, rotate: 2, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 230, damping: 16 }}
        className="relative w-max max-w-[9.75rem]"
      >
        <div className="mx-auto h-9 w-[5px] rounded-b-full border-x border-ink/55 bg-[#b9925f] shadow-[1px_0_0_rgba(255,255,255,0.25)_inset]" />
        <div className="relative -mt-1 rounded-[5px_7px_4px_6px] border-[1.5px] border-ink/80 bg-[#e6c98f] px-3 py-2 text-center font-serif text-[0.82rem] italic leading-[1.25] text-ink shadow-[2px_3px_0_rgba(21,23,20,0.16)]">
          <span className="pointer-events-none absolute -top-2 left-3 h-3 w-5 rotate-[-8deg] bg-paper/70 shadow-[0_0_0_1px_rgba(21,23,20,0.08)]" />
          <span className="pointer-events-none absolute -bottom-1.5 right-3 h-2.5 w-4 rotate-[6deg] bg-paper/60" />
          {children}
        </div>
      </motion.div>
    </div>
  );
}
