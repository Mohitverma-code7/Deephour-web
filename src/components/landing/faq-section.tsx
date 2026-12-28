"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SectionLabel } from "@/components/landing/section-label";
import { cn } from "@/lib/cn";
import { faqs } from "@/lib/landing-content";
import { siteConfig } from "@/lib/site-config";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.34;

  return (
    <section id="faq" className="relative border-b border-ink/10 bg-paper">
      <div className="container-page grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="03" label="Questions" />
            <h2 className="mt-6 font-serif text-[clamp(2.2rem,4.4vw,3.7rem)] leading-[1.04] tracking-[-0.015em] text-ink">
              Questions, <span className="italic text-forest">answered</span> plainly.
            </h2>
            <p className="mt-5 max-w-[20rem] text-[0.95rem] leading-[1.8] text-muted">
              Still curious? The source and the privacy notes are public.
            </p>
            <a
              href={siteConfig.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group mt-6"
            >
              Read the privacy policy
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink/15">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <li key={faq.question} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          aria-hidden="true"
                          className="font-mono text-[0.6rem] tracking-[0.18em] text-muted"
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={cn(
                            "font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug transition-colors duration-300",
                            open ? "text-forest" : "text-ink group-hover:text-forest",
                          )}
                        >
                          {faq.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative mt-1 grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                          open
                            ? "border-forest bg-forest text-paper"
                            : "border-ink/15 bg-paper text-ink group-hover:border-forest",
                        )}
                      >
                        <span className="absolute h-px w-3 bg-current" />
                        <span
                          className={cn(
                            "absolute h-3 w-px bg-current transition-transform duration-300",
                            open && "rotate-90 scale-y-0",
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key="panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[34rem] pb-7 pl-0 pr-6 text-[0.94rem] leading-[1.8] text-muted sm:pl-10 sm:pr-14">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
