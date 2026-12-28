"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { principles } from "@/lib/landing-content";

function PlanArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle cx="16" cy="18" r="5" />
      <path d="M32 18h48" />
      <circle cx="26" cy="40" r="5" />
      <path d="M42 40h60" />
      <circle cx="16" cy="62" r="5" />
      <path d="M32 62h36" />
    </svg>
  );
}

function FocusStepArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <circle cx="60" cy="40" r="30" strokeDasharray="2 6" />
      <circle cx="60" cy="40" r="19" />
      <circle cx="60" cy="40" r="6" fill="currentColor" stroke="none" />
      <path d="M6 40h14M100 40h14" />
    </svg>
  );
}

function ReflectStepArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" className={className} aria-hidden="true">
      <path d="M42 12a28 28 0 1 0 30 42A24 24 0 0 1 42 12Z" />
      <path d="M86 22l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" />
    </svg>
  );
}

const stepArt = [PlanArt, FocusStepArt, ReflectStepArt] as const;

export function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.78", "end 0.7"],
  });

  return (
    <section id="approach" className="relative border-b border-ink/10 bg-paper">
      <div className="container-page py-24 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="01" label="How it works" />
            <h2 className="mt-6 font-serif text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              Three steps. <span className="italic text-forest">No rush.</span>
            </h2>
          </div>
          <p className="max-w-[23rem] text-[0.98rem] leading-[1.8] text-muted lg:col-span-4 lg:col-start-9">
            A simple rhythm for the working day: choose, begin, look back. DeepHour stays out of
            the way while you move through it.
          </p>
        </div>

        <ol ref={listRef} className="relative mt-16 grid gap-14 sm:mt-24 md:grid-cols-3 md:gap-8">
          {/* connecting lines */}
          <div aria-hidden="true" className="absolute left-8 right-8 top-8 hidden h-px bg-ink/12 md:block">
            <motion.div
              style={{ scaleX: reduceMotion ? 1 : scrollYProgress }}
              className="h-full origin-left bg-forest/60"
            />
          </div>
          <div aria-hidden="true" className="absolute bottom-8 left-8 top-8 w-px bg-ink/12 md:hidden">
            <motion.div
              style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
              className="h-full w-full origin-top bg-forest/60"
            />
          </div>

          {principles.map((principle, index) => {
            const StepArt = stepArt[index];
            return (
              <li key={principle.index} className="group relative flex flex-col">
                <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper font-serif text-[1.6rem] leading-none text-forest">
                  {principle.index}
                </span>

                <Reveal delay={index * 0.08} className="mt-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">Step {principle.index}</p>
                      <h3 className="mt-3 max-w-[16rem] font-serif text-[clamp(1.7rem,2.7vw,2.3rem)] leading-[1.1] text-ink">
                        {principle.title}
                      </h3>
                    </div>
                    <StepArt className="mt-1 hidden h-12 w-auto shrink-0 text-sage transition-transform duration-500 ease-out group-hover:rotate-6 sm:block" />
                  </div>
                  <p className="mt-4 max-w-[21rem] text-[0.96rem] leading-[1.8] text-muted">
                    {principle.text}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
