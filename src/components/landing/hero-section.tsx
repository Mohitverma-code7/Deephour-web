"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useRef } from "react";
import { AppButton } from "@/components/landing/app-button";
import { BotanicalGarden } from "@/components/landing/botanical-garden";
import { MarqueeStrip } from "@/components/landing/marquee-strip";
import { FlyingExplorer } from "@/components/landing/mascots/flying-explorer";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
};

const lineUp: Variants = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: EASE },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

interface HeroSectionProps {
  onGetApp: () => void;
}

export function HeroSection({ onGetApp }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex flex-col overflow-hidden bg-paper"
    >
      <div className="container-page relative z-10 w-full shrink-0 pb-1 pt-12 text-center sm:pt-16 lg:pt-20">
        <motion.div
          ref={contentRef}
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="relative mx-auto flex w-full max-w-[62rem] flex-col items-center"
        >
          <h1 className="w-screen max-w-none px-[var(--page-gutter)] font-serif text-[clamp(1.25rem,5.6vw,7rem)] leading-[0.98] tracking-[-0.025em] text-ink">
            <span className="block overflow-hidden pb-[0.05em]">
              <motion.span variants={lineUp} className="block whitespace-nowrap">
                Beautiful things grow
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineUp} className="block whitespace-nowrap">
                <span className="italic text-forest">when you give them time.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <AppButton
              onGetApp={onGetApp}
              size="lg"
              className="w-full [&>*]:w-full sm:w-auto"
            />
            <a href="#approach" className="btn btn-outline btn-lg w-full sm:w-auto">
              Explore DeepHour
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Open sky band for the flying mascot, overlapping the garden's upper tips */}
      <div
        ref={skyRef}
        aria-hidden="true"
        className="relative -mb-6 h-24 w-full shrink-0 sm:-mb-7 sm:h-28 lg:-mb-8 lg:h-32"
      />

      <BotanicalGarden />

      <MarqueeStrip />

      <FlyingExplorer sectionRef={sectionRef} skyRef={skyRef} />
    </section>
  );
}
