"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { HeroOrbit } from "@/components/landing/hero-orbit";
import { Magnetic } from "@/components/landing/magnetic";
import { SectionLabel } from "@/components/landing/section-label";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const trustPoints = ["Android app", "Local-first", "No account needed"] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;
    const element: HTMLElement = section;

    function handleMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
      pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
    }

    function handleLeave() {
      pointerX.set(0);
      pointerY.set(0);
    }

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);
    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, [pointerX, pointerY, reduceMotion]);

  const artX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const artY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const artRotate = useTransform(smoothX, [-1, 1], [-4, 4]);
  const haloX = useTransform(smoothX, [-1, 1], [26, -26]);
  const haloY = useTransform(smoothY, [-1, 1], [18, -18]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden border-b border-ink/10 pb-16 pt-[calc(var(--nav-height)+2.5rem)] sm:pb-20 sm:pt-[calc(var(--nav-height)+3.5rem)] lg:pb-16"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 -z-20 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-[-14%] -z-20 size-[46rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(130,144,120,0.3),transparent_66%)] blur-xl"
      />

      <span
        aria-hidden="true"
        className="vertical-label absolute right-5 top-1/2 hidden -translate-y-1/2 xl:block"
      >
        Attention is the new currency
      </span>

      <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6 xl:gap-10">
        {/* Copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 lg:col-span-7"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <SectionLabel index="00" label="DeepHour — Android" />
            <span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span className="eyebrow">A quieter way to focus</span>
          </motion.div>

          <h1 className="mt-7 font-serif text-[clamp(2.9rem,11.4vw,5.2rem)] leading-[0.92] tracking-[-0.025em] text-ink sm:text-[clamp(4.2rem,9.6vw,6.6rem)] lg:text-[clamp(4.4rem,7.4vw,7.4rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineUp} className="block">
                Make time
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineUp} className="block">
                for what
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineUp} className="relative inline-block">
                <span className="italic text-forest">matters.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="spin-slower absolute -right-[0.62em] top-[0.22em] size-[0.36em] text-sage"
                >
                  <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6 4.6 19.4" />
                </svg>
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[31rem] text-pretty text-[1.02rem] leading-[1.8] text-muted sm:text-[1.1rem]"
          >
            A calmer space to organize your tasks, build better focus habits, and make every hour
            count. Free of noise and clutter. Just the work that matters.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Magnetic className="inline-flex">
              <a
                href="#approach"
                className="group inline-flex items-center gap-3 text-[0.78rem] font-medium uppercase tracking-[0.1em] text-ink"
              >
                <span className="grid size-10 place-items-center rounded-full border border-ink/20 transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </span>
                <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-ink/40">
                  Explore the idea
                </span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted"
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-forest" />
                {point}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Abstract stage */}
        <div className="relative mx-auto w-full max-w-[26rem] sm:max-w-[32rem] lg:col-span-5 lg:max-w-none">
          <motion.div
            aria-hidden="true"
            style={{ x: haloX, y: haloY }}
            className="pointer-events-none absolute inset-[8%] rounded-full border border-ink/10"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: haloX, y: haloY }}
            className="pointer-events-none absolute inset-[20%] rounded-full bg-sage/15 blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
            style={{ x: artX, y: artY, rotate: artRotate }}
            className="relative aspect-square w-full"
          >
            <div className="float-slow absolute inset-0">
              <HeroOrbit className="size-full" />
            </div>
          </motion.div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-0 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted/80"
          >
            Fig. 01
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted/80"
          >
            The hour, held open
          </span>
        </div>
      </div>
    </section>
  );
}
