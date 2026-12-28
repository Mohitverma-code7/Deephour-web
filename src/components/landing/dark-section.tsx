"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FLOW_LINES = [
  {
    d: "M-60 380 C 140 260 300 470 520 360 C 720 258 880 430 1080 330 C 1180 280 1250 300 1300 280",
    colors: ["#f4efe2", "#cfe0c6", "#e6c98f"],
    width: 1.4,
    opacity: 0.65,
  },
  {
    d: "M-60 440 C 140 320 300 530 520 420 C 720 318 880 490 1080 390 C 1180 340 1250 360 1300 340",
    colors: ["#a9c7a0", "#cfe0c6", "#f4efe2"],
    width: 1,
    opacity: 0.45,
  },
  {
    d: "M-60 500 C 140 380 300 590 520 480 C 720 378 880 550 1080 450 C 1180 400 1250 420 1300 400",
    colors: ["#f4efe2", "#e6c98f", "#cfe0c6"],
    width: 1.8,
    opacity: 0.75,
  },
  {
    d: "M-60 560 C 140 440 300 650 520 540 C 720 438 880 610 1080 510 C 1180 460 1250 480 1300 460",
    colors: ["#9bb892", "#cfe0c6", "#e6c98f"],
    width: 1,
    opacity: 0.4,
  },
  {
    d: "M-60 620 C 140 500 300 710 520 600 C 720 498 880 670 1080 570 C 1180 520 1250 540 1300 520",
    colors: ["#e6c98f", "#f4efe2", "#cfe0c6"],
    width: 1.2,
    opacity: 0.55,
  },
] as const;

export function DarkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const ringY = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  return (
    <section
      id="quiet"
      ref={sectionRef}
      className="on-dark relative isolate overflow-hidden bg-forest text-cream"
    >
      {/* Deep texture layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(130,144,120,0.35),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14] [background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22180%22%20height=%22180%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.8%22%20numOctaves=%222%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22/%3E%3C/svg%3E')]"
      />

      {/* Slow-moving organic lines */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: artY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-full"
      >
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMax slice"
          className="size-full"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            {FLOW_LINES.map((line, index) => (
              <linearGradient
                key={line.d}
                id={`flow-gradient-${index}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor={line.colors[0]} stopOpacity="0" />
                <stop offset="22%" stopColor={line.colors[1]} />
                <stop offset="55%" stopColor={line.colors[2]} />
                <stop offset="78%" stopColor={line.colors[1]} />
                <stop offset="100%" stopColor={line.colors[0]} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {FLOW_LINES.map((line, index) => (
            <motion.path
              key={line.d}
              d={line.d}
              fill="none"
              stroke={`url(#flow-gradient-${index})`}
              strokeWidth={line.width}
              strokeOpacity={line.opacity}
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 2.4, delay: index * 0.14, ease: EASE }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Concentric signal rings */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: ringY }}
        className="pointer-events-none absolute -right-40 top-10 -z-10 hidden size-[34rem] sm:block"
      >
        {[0, 1, 2, 3].map((ring) => (
          <div
            key={ring}
            className="pulse-ring absolute inset-0 rounded-full border border-cream/15"
            style={{
              animationDelay: `${ring * 1.5}s`,
              inset: `${ring * 14}%`,
            }}
          />
        ))}
        <div className="absolute inset-[38%] rounded-full border border-cream/25" />
        <div className="absolute inset-[48%] rounded-full bg-cream/70" />
      </motion.div>

      <div className="container-page relative py-24 sm:py-36">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionLabel index="02" label="Quiet by design" dark />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/45">
            A stance, not a feature
          </span>
        </div>

        <h2 className="mt-12 font-serif text-[clamp(2.6rem,7.6vw,7rem)] leading-[0.98] tracking-[-0.025em] text-cream sm:mt-16">
          <Reveal>
            <span className="block">The world</span>
            <span className="block">
              is <span className="italic text-gold">loud.</span>
            </span>
          </Reveal>
          <Reveal delay={0.12}>
            <span className="mt-2 block sm:mt-4 lg:pl-[16%]">
              Your mind
            </span>
            <span className="block lg:pl-[16%]">
              doesn’t <span className="italic text-gold">have</span> to be.
            </span>
          </Reveal>
        </h2>

        <div className="mt-16 grid gap-8 border-t border-cream/15 pt-8 sm:mt-24 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <p className="max-w-[26rem] text-[1.02rem] leading-[1.85] text-cream/75">
              No badges. No noise to keep up with. DeepHour keeps the distractions out so your
              attention can stay where you put it.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-2 gap-6 font-mono text-[0.62rem] uppercase tracking-[0.2em]">
              <div className="border-l border-cream/25 pl-4">
                <dt className="text-paper/45">Noise</dt>
                <dd className="mt-2 text-[0.82rem] tracking-[0.14em] text-cream">Off</dd>
              </div>
              <div className="border-l border-cream/25 pl-4">
                <dt className="text-paper/45">Attention</dt>
                <dd className="mt-2 text-[0.82rem] tracking-[0.14em] text-cream">Yours</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
