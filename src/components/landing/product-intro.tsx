import Image from "next/image";
import { ArrowDown, Compass, ListTodo, Timer } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { productPrinciples } from "@/lib/content";

const principleIcons = [ListTodo, Timer, Compass];

export function ProductIntro() {
  return (
    <section id="product" className="relative border-t border-ink/[0.06] bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="01" label="The philosophy" />
            <h2 className="display-heading mt-7 text-[clamp(2.85rem,7vw,5.9rem)] uppercase">
              Make space{" "}
              <span className="block">
                for deep <span className="text-sage-deep">work.</span>
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-1.5 xl:pl-8">
            <p className="text-pretty text-[1.02rem] leading-[1.8] text-muted">
              DeepHour brings tasks, projects, and focused sessions into one calm, local-first
              workspace. No feeds. No noise. Just a clear view of what deserves your attention —
              and a gentle way to give it your best.
            </p>
            <a
              href="#showcase"
              className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold tracking-[-0.01em] text-ink"
            >
              <span className="border-b border-ink/25 pb-1 transition-colors duration-300 group-hover:border-ink">
                See how it feels in the app
              </span>
              <span className="grid size-8 place-items-center rounded-full border border-ink/12 transition-all duration-300 group-hover:border-ink/30 group-hover:bg-ink group-hover:text-paper">
                <ArrowDown aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-ink/10 sm:mt-20 lg:grid-cols-3">
          {productPrinciples.map((principle, index) => {
            const Icon = principleIcons[index];
            return (
              <Reveal
                key={principle.index}
                delay={0.08 * index}
                className="border-b border-ink/10 py-8 last:border-b-0 lg:border-b-0 lg:border-l lg:border-ink/10 lg:px-9 lg:py-9 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-sage-deep">
                    {principle.index}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-paper-bright text-sage-deep">
                    <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.7} />
                  </span>
                </div>
                <h3 className="mt-6 text-[1.45rem] font-semibold leading-tight tracking-[-0.035em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.94rem] leading-7 text-muted">{principle.text}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} className="mt-16 lg:mt-24">
          <div className="bg-grain relative overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:rounded-[2.5rem] lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-sage/15 blur-3xl"
            />
            <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow text-muted">The DeepHour promise</p>
                <p className="mt-5 max-w-[45rem] text-[clamp(1.9rem,4.2vw,3.55rem)] font-medium leading-[1.06] tracking-[-0.052em] text-ink">
                  <span className="block">“Small, honest blocks</span>
                  <span className="block">
                    of <span className="text-sage-deep">deep work.</span>”
                  </span>
                </p>
                <p className="mt-6 max-w-[35rem] text-[0.97rem] leading-[1.8] text-muted">
                  Start with one task. Give it a target. The rest follows from a single honest
                  block — and a quiet place to see how far it took you.
                </p>
              </div>

              <div className="relative mx-auto grid size-40 place-items-center sm:size-44" aria-hidden="true">
                <svg viewBox="0 0 180 180" className="seal-spin absolute inset-0 size-full">
                  <defs>
                    <path
                      id="seal-circle"
                      d="M 90,90 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
                    />
                  </defs>
                  <text className="fill-ink/55 font-mono text-[9.1px] uppercase tracking-[0.16em]">
                    <textPath href="#seal-circle" startOffset="0">
                      One honest hour at a time · DeepHour · Make today count ·
                    </textPath>
                  </text>
                </svg>
                <Image
                  src="/brand/deephour-mark.png"
                  alt=""
                  width={58}
                  height={58}
                  className="size-[3.6rem]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
