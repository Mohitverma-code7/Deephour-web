"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { CharacterAnimationController } from "@/components/landing/mascots/character-animation-controller";
import { FocusCharacter } from "@/components/landing/mascots/focus-character";
import { MoonCharacter } from "@/components/landing/mascots/moon-character";
import { Sleepyhead } from "@/components/landing/mascots/sleepyhead";
import { SproutCharacter } from "@/components/landing/mascots/sprout-character";
import { Reveal } from "@/components/landing/reveal";
import { principles } from "@/lib/landing-content";

const stepArt = [SproutCharacter, FocusCharacter, MoonCharacter] as const;

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.78", "end 0.7"],
  });

  return (
    <CharacterAnimationController sectionRef={sectionRef}>
      <section
        ref={sectionRef}
        id="approach"
        className="relative overflow-hidden border-b border-ink/10 bg-paper"
      >
      <div className="container-page pb-36 pt-24 sm:pb-44 sm:pt-32 lg:pb-48">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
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
                      <h3 className="max-w-[16rem] font-serif text-[clamp(1.7rem,2.7vw,2.3rem)] leading-[1.1] text-ink">
                        {principle.title}
                      </h3>
                    </div>
                    <StepArt className="mt-2 block size-14 shrink-0 sm:size-20" />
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

        <Sleepyhead />
      </section>
    </CharacterAnimationController>
  );
}
