"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Lock } from "lucide-react";
import { GithubIcon } from "@/components/landing/github-icon";
import type { CSSProperties } from "react";
import {
  FocusTimerWidget,
  ProjectWidget,
  TodayTasksWidget,
  WeeklyFocusWidget,
} from "@/components/landing/floating-widgets";
import { PhoneFrame } from "@/components/landing/phone-frame";
import { heroCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const trustPoints = ["Android app", "Local-first", "No account needed"] as const;

interface HeroProps {
  githubUrl: string | null;
}

export function Hero({ githubUrl }: HeroProps) {
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.08,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: EASE },
    },
  };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-16 pt-[calc(var(--nav-height)+2.5rem)] sm:pb-24 sm:pt-[calc(var(--nav-height)+3.25rem)] xl:pb-20 xl:pt-[calc(var(--nav-height)+1.5rem)]"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(120%_95%_at_82%_38%,#e4e9dc_0%,rgba(228,233,220,0.42)_34%,transparent_63%)]"
      />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-20 -z-20 hidden size-[46rem] rounded-full border border-ink/[0.055] xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-44 -z-20 hidden size-[34rem] rounded-full border border-ink/[0.045] xl:block"
      />

      <div className="container-page relative z-10 grid items-center gap-12 xl:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] xl:gap-3">
        {/* Copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-20 mx-auto max-w-[42rem] text-center xl:mx-0 xl:max-w-none xl:text-left"
        >
          <motion.div variants={item} className="flex justify-center xl:justify-start">
            <span className="eyebrow rounded-full border border-ink/[0.09] bg-paper/70 px-4 py-2 text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-sm">
              <span className="dot-pulse size-1.5 rounded-full bg-sage-deep" />
              {heroCopy.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="display-heading mt-6 text-[clamp(2.9rem,12.8vw,4.7rem)] uppercase sm:mt-7 sm:text-[clamp(4.4rem,8.6vw,6.2rem)] xl:text-[clamp(5.15rem,6.45vw,7.15rem)]"
          >
            <span className="block">Own your</span>{" "}
            <span className="block">
              time. <span className="text-sage-deep">Find</span>
            </span>{" "}
            <span className="block">
              your{" "}
              <span className="relative inline-block text-sage-deep">
                focus.
                <span
                  aria-hidden="true"
                  className="absolute -right-[0.24em] top-[0.06em] inline-block size-[0.13em] rounded-full bg-sage-deep"
                />
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-pretty mx-auto mt-6 max-w-[31rem] text-[1.02rem] leading-[1.75] text-muted sm:mt-7 sm:text-[1.1rem] xl:mx-0"
          >
            {heroCopy.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap xl:justify-start"
          >
            <a href="#showcase" className="btn btn-primary btn-lg group w-full sm:w-auto">
              {heroCopy.primaryCta}
              <span className="btn-icon bg-white/10 text-paper">
                <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-lg group w-full sm:w-auto"
              >
                <GithubIcon className="size-[1.05rem]" />
                {heroCopy.githubCta}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="The public source link is coming soon"
                className="btn btn-outline btn-lg w-full sm:w-auto"
              >
                <Lock aria-hidden="true" className="size-3.5" />
                {heroCopy.githubUnavailableCta}
              </button>
            )}
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.68rem] font-medium uppercase tracking-[0.15em] text-muted xl:justify-start"
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-3.5 text-sage-deep" strokeWidth={2.4} />
                {point}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Phone stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.16, ease: EASE }}
          className="relative mx-auto w-full max-w-[40rem] xl:max-w-none"
        >
          <div className="relative h-[552px] w-full sm:h-[710px] xl:h-[770px]">
            {/* Halo */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[86%] max-w-[35rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_34%_28%,#edf1e8_0%,#d8e1cf_43%,#c2d0b7_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_60px_100px_-54px_rgba(93,113,86,0.55)]"
            />
            <div
              aria-hidden="true"
              className="ring-orbit absolute left-1/2 top-1/2 aspect-square w-[99%] max-w-[40.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[70%] max-w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper/45 blur-md"
            />

            {/* Decorative orbit marks */}
            <span
              aria-hidden="true"
              className="absolute left-[7%] top-[35%] hidden size-2.5 rounded-full border-[3px] border-paper bg-sage-deep shadow-sm sm:block"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-[18%] right-[9%] hidden size-2 rounded-full bg-paper shadow-[0_0_0_5px_rgba(255,255,255,0.3)] sm:block"
            />

            {/* Phone */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[252px] sm:w-[300px] xl:w-[336px]"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-[55%] -z-10 h-[82%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#243329]/30 blur-[54px]"
                />
                <PhoneFrame
                  src="/screens/home.png"
                  alt="DeepHour dashboard on Android showing 25 minutes focused today, a daily goal, a one-day streak, and today’s tasks."
                  priority
                  sizes="(max-width: 639px) 252px, (max-width: 1279px) 300px, 336px"
                />
              </motion.div>
            </div>

            {/* Floating widgets — tablet and desktop */}
            <div
              className="float-slow absolute left-0 top-[13%] z-20 hidden w-[190px] sm:block xl:-left-[2.5%] xl:w-[204px]"
              style={{ "--float-rotate": "-3.2deg" } as CSSProperties}
              aria-hidden="true"
            >
              <FocusTimerWidget />
            </div>
            <div
              className="float-slow-delayed absolute right-0 top-[7%] z-20 hidden w-[198px] sm:block xl:-right-[2.5%] xl:w-[216px]"
              style={{ "--float-rotate": "2.4deg" } as CSSProperties}
              aria-hidden="true"
            >
              <TodayTasksWidget />
            </div>
            <div
              className="float-slow-delayed absolute bottom-[8%] left-[1%] z-20 hidden w-[190px] sm:block xl:-left-[1.5%] xl:w-[210px]"
              style={{ "--float-rotate": "-1.6deg" } as CSSProperties}
              aria-hidden="true"
            >
              <ProjectWidget />
            </div>
            <div
              className="float-slow absolute bottom-[6%] right-[1%] z-20 hidden w-[198px] sm:block xl:-right-[2%] xl:w-[220px]"
              style={{ "--float-rotate": "2deg" } as CSSProperties}
              aria-hidden="true"
            >
              <WeeklyFocusWidget />
            </div>
          </div>

          {/* Compact widgets below the phone on small screens */}
          <div className="mt-1 grid grid-cols-2 items-stretch gap-2.5 sm:hidden" aria-hidden="true">
            <FocusTimerWidget compact />
            <TodayTasksWidget compact />
            <ProjectWidget compact />
            <WeeklyFocusWidget compact />
          </div>

          <p className="mt-7 text-center font-mono text-[0.56rem] uppercase tracking-[0.19em] text-muted/75 xl:mt-4">
            Real app screen · DeepHour v{siteConfig.appVersion} on Android
          </p>
        </motion.div>
      </div>
    </section>
  );
}
