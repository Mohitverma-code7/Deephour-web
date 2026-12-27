import { ArrowUpRight, FileText, Folder, Lock, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/landing/github-icon";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { siteConfig } from "@/lib/site-config";

interface GitHubSectionProps {
  githubUrl: string | null;
}

const projectMap = [
  { path: "app/", detail: "screens & navigation" },
  { path: "features/", detail: "focus, tasks, insights…" },
  { path: "db/", detail: "SQLite schema & repositories" },
  { path: "services/", detail: "notifications & data export" },
  { path: "store/", detail: "timer & settings state" },
  { path: "components/", detail: "shared interface pieces" },
] as const;

export function GitHubSection({ githubUrl }: GitHubSectionProps) {
  const hasRepo = Boolean(githubUrl);

  return (
    <section
      id="github"
      className="relative isolate overflow-hidden border-t border-white/[0.05] bg-forest py-24 text-paper sm:py-32 lg:py-36"
    >
      <div aria-hidden="true" className="dark-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-10 size-[38rem] rounded-full bg-sage/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -right-32 size-[32rem] rounded-full bg-[#31483c]/50 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel dark index="06" label="Source & transparency" />
              <h2 className="display-heading mt-7 text-[clamp(2.8rem,6.3vw,5.2rem)] uppercase text-paper">
                Built to be{" "}
                <span className="block text-sage-soft">explored.</span>
              </h2>
              <p className="text-pretty mt-7 max-w-[27rem] text-[1.02rem] leading-[1.8] text-paper/60">
                Explore the project, discover how it works, and follow its development.
              </p>
              <p className="mt-4 max-w-[27rem] text-[0.92rem] leading-[1.75] text-paper/45">
                {hasRepo
                  ? "The source is public. Browse the code, open an issue, or follow along as DeepHour grows."
                  : "The repository is currently private. The source link will appear here once it is ready to share."}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {githubUrl ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light btn-lg group"
                  >
                    <GithubIcon className="size-[1.05rem]" />
                    View Source Code
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="btn btn-outline-light btn-lg"
                  >
                    <Lock aria-hidden="true" className="size-3.5" />
                    Source coming soon
                  </button>
                )}

                <a
                  href={siteConfig.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-lg group"
                >
                  <FileText aria-hidden="true" className="size-4" />
                  Privacy policy
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <a
                href={siteConfig.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2.5 text-[0.8rem] text-paper/45 transition-colors duration-300 hover:text-paper/80"
              >
                <span className="grid size-7 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-paper/60 transition-colors duration-300 group-hover:text-paper">
                  <GithubIcon className="size-3.5" />
                </span>
                Follow the builder on GitHub
                <span className="font-mono text-[0.6rem] tracking-[0.08em] text-paper/35">
                  @Mohitverma-code7
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative mx-auto max-w-[40rem] lg:ml-auto">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-white/[0.06] bg-white/[0.02]"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f1210] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.85)]">
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3.5 sm:px-6">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/15" />
                    <span className="size-2.5 rounded-full bg-white/10" />
                    <span className="size-2.5 rounded-full bg-sage-soft/40" />
                  </div>
                  <p className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1 font-mono text-[0.56rem] tracking-[0.06em] text-paper/45 sm:inline-flex">
                    <GithubIcon className="size-3" />
                    Mohitverma-code7 / DeepHour
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-paper/50">
                    {hasRepo ? (
                      <>
                        <span className="size-1.5 rounded-full bg-sage-soft" />
                        Public
                      </>
                    ) : (
                      <>
                        <Lock aria-hidden="true" className="size-2.5" />
                        Private preview
                      </>
                    )}
                  </span>
                </div>

                <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-7">
                  <div className="flex flex-col">
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-sage-soft/65">
                      Project overview
                    </p>
                    <p className="mt-3 text-[1.65rem] font-semibold leading-none tracking-[-0.045em] text-paper">
                      DeepHour
                    </p>
                    <p className="mt-3 max-w-[16rem] text-[0.82rem] leading-6 text-paper/50">
                      A calmer place to plan the day, protect your attention, and learn from the
                      work you finish.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["Android", "Expo", "React Native", "SQLite"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.09] bg-white/[0.025] px-2.5 py-1 font-mono text-[0.56rem] text-paper/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto hidden pt-7 md:block">
                      <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        <Sparkles aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-sage-soft/80" />
                        <p className="text-[0.72rem] leading-5 text-paper/45">
                          Built as one considered product — from the first onboarding screen to
                          the last reflection.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[1.2rem] border border-white/[0.07] bg-white/[0.025]">
                    <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
                      <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-paper/40">
                        Project map
                      </p>
                      <span className="font-mono text-[0.52rem] text-paper/25">v1.0.0</span>
                    </div>
                    <ul className="divide-y divide-white/[0.045] px-2 py-1">
                      {projectMap.map((item) => (
                        <li
                          key={item.path}
                          className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 px-2 py-2.5"
                        >
                          <Folder
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-sage-soft/60"
                            strokeWidth={1.75}
                          />
                          <span className="w-[5.7rem] shrink-0 font-mono text-[0.64rem] text-paper/80">
                            {item.path}
                          </span>
                          <span className="min-w-0 flex-1 basis-[9rem] text-[0.62rem] leading-4 text-paper/35 sm:basis-auto">
                            {item.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-5 py-3.5 sm:px-7">
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.15em] text-paper/35">
                    A local-first Android app
                  </p>
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.15em] text-paper/35">
                    Source · {hasRepo ? "public" : "coming soon"}
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-12 -left-3 hidden rotate-[-2deg] items-center gap-2.5 rounded-2xl border border-white/10 bg-[#1b211d] px-4 py-3 shadow-[0_24px_40px_-22px_rgba(0,0,0,0.8)] sm:flex lg:-left-6">
                <span className="grid size-7 place-items-center rounded-full bg-sage-soft/15 text-sage-soft">
                  <Lock aria-hidden="true" className="size-3.5" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-medium leading-tight text-paper/85">
                    No account required
                  </p>
                  <p className="mt-0.5 text-[0.56rem] leading-tight text-paper/40">
                    Your data stays on your device
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
