import Image from "next/image";
import { ArrowUp, ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/landing/github-icon";
import { Reveal } from "@/components/landing/reveal";
import { siteConfig } from "@/lib/site-config";

interface FinalCTAProps {
  githubUrl: string | null;
}

const assurances = ["Local-first on Android", "No account needed", "Built for deep work"] as const;

export function FinalCTA({ githubUrl }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal>
          <div className="bg-grain relative isolate overflow-hidden rounded-[2.25rem] border border-white/[0.06] bg-forest px-5 py-16 text-center text-paper shadow-[0_60px_110px_-60px_rgba(15,17,14,0.75)] sm:rounded-[3rem] sm:px-10 sm:py-24 lg:px-16 lg:py-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(85%_80%_at_50%_0%,rgba(130,144,120,0.34)_0%,rgba(28,36,32,0.3)_45%,transparent_75%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-32 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full border border-white/[0.055]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 top-1/2 -z-10 size-[34rem] -translate-y-1/2 rounded-full border border-white/[0.055]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] sm:size-[30rem]"
            />
            <p
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-[0.14em] -z-10 select-none whitespace-nowrap text-center text-[22vw] font-semibold uppercase leading-none tracking-[-0.07em] text-transparent opacity-70 [-webkit-text-stroke:1px_rgba(246,245,240,0.09)]"
            >
              DeepHour
            </p>

            <div className="relative flex flex-col items-center">
              <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-paper/60 backdrop-blur-sm">
                <Image
                  src="/brand/deephour-mark.png"
                  alt=""
                  width={18}
                  height={18}
                  className="size-[1.15rem]"
                />
                Your next hour starts here
              </span>

              <h2 className="display-heading mt-8 text-[clamp(2.9rem,8.6vw,7.4rem)] uppercase text-paper">
                <span className="block">Make your</span>{" "}
                <span className="block">next hour</span>{" "}
                <span className="block text-sage-soft">count.</span>
              </h2>

              <p className="text-pretty mx-auto mt-7 max-w-[31rem] text-[1rem] leading-[1.8] text-paper/60 sm:text-[1.06rem]">
                Start building a more intentional relationship with time. One task, one focused
                block, one honest hour at a time.
              </p>

              <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <a href="#showcase" className="btn btn-light btn-lg group w-full sm:w-auto">
                  Explore DeepHour
                  <span className="btn-icon bg-forest/10 text-forest">
                    <ArrowUp
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                  </span>
                </a>

                {githubUrl ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light btn-lg group w-full sm:w-auto"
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
                    className="btn btn-outline-light btn-lg w-full sm:w-auto"
                  >
                    <Lock aria-hidden="true" className="size-3.5" />
                    Source coming soon
                  </button>
                )}
              </div>

              <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
                {assurances.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.15em] text-paper/40"
                  >
                    <span aria-hidden="true" className="size-1 rounded-full bg-sage-soft/80" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/25">
                DeepHour v{siteConfig.appVersion} · Android
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
