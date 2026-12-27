"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Smartphone } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { PhoneFrame } from "@/components/landing/phone-frame";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { showcaseScreens, type ShowcaseScreen } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppShowcase() {
  const [activeKey, setActiveKey] = useState<ShowcaseScreen["key"]>("today");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    showcaseScreens.findIndex((screen) => screen.key === activeKey),
  );
  const screen = showcaseScreens[activeIndex];

  function selectTab(index: number, focus = false) {
    const next = showcaseScreens[(index + showcaseScreens.length) % showcaseScreens.length];
    setActiveKey(next.key);
    if (focus) {
      tabRefs.current[(index + showcaseScreens.length) % showcaseScreens.length]?.focus();
    }
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0, true);
        break;
      case "End":
        event.preventDefault();
        selectTab(showcaseScreens.length - 1, true);
        break;
      default:
        break;
    }
  }

  const panelMotion = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
    transition: { duration: 0.36, ease: EASE },
  };

  return (
    <section
      id="showcase"
      className="relative isolate overflow-hidden border-y border-white/[0.05] bg-forest py-24 text-paper sm:py-32 lg:py-36"
    >
      <div aria-hidden="true" className="dark-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-56 top-16 size-[44rem] rounded-full bg-sage/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-40 size-[36rem] rounded-full bg-[#31483c]/50 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel dark index="03" label="App showcase" />
            <h2 className="display-heading mt-7 text-[clamp(2.8rem,6.8vw,5.6rem)] uppercase text-paper">
              Your workspace.{" "}
              <span className="block text-sage-soft">Your pace.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2 xl:pl-10">
            <p className="text-pretty max-w-[26rem] text-[1rem] leading-[1.8] text-paper/60 lg:ml-auto">
              Four views of one quiet workflow. Start with the day in front of you, settle into
              focused work, give it shape, and learn from what you finish.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-paper/60 lg:ml-auto">
              <Smartphone aria-hidden="true" className="size-3.5 text-sage-soft" />
              Genuine app captures · Android · v{siteConfig.appVersion}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-12 sm:mt-16">
          <div
            role="tablist"
            aria-label="DeepHour app views"
            className="no-scrollbar grid grid-cols-2 sm:flex sm:gap-2 sm:overflow-x-auto sm:border-b sm:border-white/10"
          >
            {showcaseScreens.map((item, index) => {
              const selected = item.key === activeKey;
              return (
                <button
                  key={item.key}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`showcase-tab-${item.key}`}
                  aria-selected={selected}
                  aria-controls="showcase-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveKey(item.key)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className="group relative rounded-t-xl border-b border-white/10 px-4 py-3.5 text-left text-sm font-medium tracking-[-0.01em] transition-colors duration-300 hover:text-paper focus-visible:outline-offset-[-2px] sm:shrink-0 sm:border-b-0 sm:px-6 sm:py-4"
                >
                  <span
                    className={
                      selected
                        ? "relative text-paper"
                        : "relative text-paper/45 transition-colors group-hover:text-paper/80"
                    }
                  >
                    <span className="mr-2 font-mono text-[0.58rem] tracking-[0.12em] text-sage-soft/80">
                      {item.index}
                    </span>
                    {item.tab}
                    {selected ? (
                      <motion.span
                        layoutId="showcase-tab-underline"
                        className="absolute -bottom-3.5 left-0 h-0.5 w-full rounded-full bg-sage-soft"
                        transition={{ duration: 0.4, ease: EASE }}
                      />
                    ) : null}
                  </span>
                </button>
              );
            })}
            <div className="ml-auto hidden items-center gap-2 pb-3 pl-6 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-paper/35 sm:flex">
              Use
              <span className="grid size-5 place-items-center rounded border border-white/10">
                <ArrowLeft aria-hidden="true" className="size-3" />
              </span>
              <span className="grid size-5 place-items-center rounded border border-white/10">
                <ArrowRight aria-hidden="true" className="size-3" />
              </span>
              to browse
            </div>
          </div>

          <div
            id="showcase-panel"
            role="tabpanel"
            aria-labelledby={`showcase-tab-${screen.key}`}
            className="mt-8 grid items-center gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-10 xl:gap-14"
          >
            {/* Copy */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={screen.key} {...panelMotion}>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-sage-soft/75">
                    App view {screen.index} / {String(showcaseScreens.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 max-w-[22rem] text-[clamp(2.1rem,4.2vw,3.55rem)] font-medium leading-[1.02] tracking-[-0.052em] text-paper">
                    {screen.title}
                  </h3>
                  <p className="mt-5 max-w-[27rem] text-[0.98rem] leading-[1.8] text-paper/60">
                    {screen.description}
                  </p>

                  <ul className="mt-7 space-y-3.5">
                    {screen.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[0.9rem] leading-6 text-paper/80">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-sage-soft/25 bg-sage-soft/10 text-sage-soft">
                          <Check aria-hidden="true" className="size-3" strokeWidth={2.4} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {showcaseScreens.map((item, index) => (
                        <button
                          key={item.key}
                          type="button"
                          tabIndex={-1}
                          onClick={() => selectTab(index)}
                          aria-label={`Show ${item.tab} screen`}
                          className="grid size-8 place-items-center rounded-full focus-visible:outline-offset-0"
                        >
                          <span
                            aria-hidden="true"
                            className={
                              index === activeIndex
                                ? "h-1.5 w-6 rounded-full bg-sage-soft transition-all duration-300"
                                : "size-1.5 rounded-full bg-paper/20 transition-all duration-300 hover:bg-paper/50"
                            }
                          />
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[0.58rem] tracking-[0.16em] text-paper/40">
                      {screen.index} — {String(showcaseScreens.length).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Device stage */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="relative mx-auto flex min-h-[540px] w-full max-w-[620px] items-center justify-center overflow-hidden rounded-[2.25rem] border border-white/[0.08] bg-[radial-gradient(90%_80%_at_50%_25%,rgba(130,144,120,0.28)_0%,rgba(28,36,32,0.55)_48%,rgba(15,17,14,0.35)_100%)] px-6 py-10 sm:min-h-[650px] sm:rounded-[2.75rem] sm:px-10 lg:min-h-[690px]">
                <div
                  aria-hidden="true"
                  className="focus-breathe pointer-events-none absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage-soft/10 sm:size-[33rem]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 size-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage-soft/[0.07] sm:size-[26rem]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 h-52 w-[75%] -translate-x-1/2 rounded-[100%] bg-sage/20 blur-3xl"
                />

                <div className="absolute left-5 top-5 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-forest/55 px-3.5 py-2 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/65 backdrop-blur-md sm:flex">
                  <span className="size-1.5 rounded-full bg-sage-soft" />
                  0{activeIndex + 1} · {screen.tab} view
                </div>

                <div className="absolute bottom-6 right-5 z-20 hidden rounded-2xl border border-white/10 bg-forest/60 px-4 py-3 text-left backdrop-blur-md sm:block">
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-paper/45">
                    Captured on Android
                  </p>
                  <p className="mt-1 text-[0.78rem] font-medium tracking-[-0.01em] text-paper/85">
                    DeepHour v{siteConfig.appVersion}
                  </p>
                </div>

                <div className="relative z-10 w-[68%] max-w-[16.5rem] sm:w-[56%] sm:max-w-[19rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={screen.key}
                      initial={{ opacity: 0, y: 22, scale: 0.965 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.42, ease: EASE }}
                    >
                      <PhoneFrame
                        src={screen.image}
                        alt={screen.alt}
                        sizes="(max-width: 640px) 60vw, 320px"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-[0.72rem] leading-5 text-paper/35">
            Real screens from DeepHour {siteConfig.appVersion} on Android. Interface details may
            evolve as the app grows.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
