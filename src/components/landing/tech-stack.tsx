import { Database, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { techGroups } from "@/lib/content";

const manifest = [
  { Icon: Smartphone, label: "Platform", value: "Android" },
  { Icon: Layers, label: "Framework", value: "Expo SDK 57.0.28" },
  { Icon: Database, label: "Storage", value: "On-device SQLite" },
  { Icon: ShieldCheck, label: "Accounts", value: "Not required" },
] as const;

export function TechStack() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-ink/[0.06] bg-[#f1f0e9] py-24 sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 size-[32rem] rounded-full border border-ink/[0.045]"
      />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="05" label="Under the hood" />
              <h2 className="display-heading mt-7 text-[clamp(2.8rem,6.2vw,5.3rem)] uppercase">
                Built with{" "}
                <span className="block text-sage-deep">purpose.</span>
              </h2>
              <p className="text-pretty mt-7 max-w-[27rem] text-[1rem] leading-[1.8] text-muted">
                DeepHour is a native Android app built with Expo and React Native, backed by a
                local SQLite database. The stack stays deliberately small, so the experience can
                stay fast, private, and focused on the work.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <div className="overflow-hidden rounded-[1.75rem] border border-ink/[0.07] bg-forest text-paper shadow-[0_36px_70px_-44px_rgba(15,17,14,0.65)]">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper/45">
                    App manifest
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-soft/20 bg-sage-soft/10 px-2.5 py-1 text-[0.56rem] font-medium text-sage-soft">
                    <span className="size-1.5 rounded-full bg-sage-soft" />
                    Local-first
                  </span>
                </div>
                <dl className="divide-y divide-white/[0.07] px-5 sm:px-6">
                  {manifest.map(({ Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4 py-3.5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-sage-soft">
                        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                      </span>
                      <dt className="w-24 shrink-0 text-[0.72rem] text-paper/45">{label}</dt>
                      <dd className="text-right text-[0.82rem] font-medium tracking-[-0.01em] text-paper/90 sm:flex-1">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-white/[0.08] px-5 py-3.5 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-paper/35 sm:px-6">
                  DeepHour v1.0.0 · package versions from the app manifest
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-3">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5 border-b border-ink/15 pb-5">
              <p className="text-[1.05rem] font-semibold tracking-[-0.025em] text-ink">
                The build, at a glance.
              </p>
              <span className="whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                04 disciplines
              </span>
            </div>

            <ol>
              {techGroups.map((group, index) => (
                <Reveal key={group.label} delay={0.06 * index}>
                  <li className="group grid gap-3 border-b border-ink/10 py-7 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-8 lg:py-8">
                    <div className="flex items-start gap-2.5 sm:flex-col sm:gap-2">
                      <span className="font-mono text-[0.6rem] tracking-[0.16em] text-sage-deep">
                        0{index + 1}
                      </span>
                      <span className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink/75">
                        {group.label}
                      </span>
                    </div>
                    <div>
                      <p className="max-w-[31rem] text-[1rem] font-medium leading-[1.65] tracking-[-0.02em] text-ink/90">
                        {group.detail}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {group.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-full border border-ink/[0.09] bg-paper-bright/75 px-3 py-1.5 font-mono text-[0.61rem] tracking-[0.01em] text-ink/65 transition-colors duration-300 group-hover:border-ink/20"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[27rem] text-[0.78rem] leading-6 text-muted">
                  Every tool listed here is used in the app itself — no prototypes or
                  placeholders in the credits.
                </p>
                <span className="shrink-0 whitespace-nowrap font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted/70">
                  Verified · 2026
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
