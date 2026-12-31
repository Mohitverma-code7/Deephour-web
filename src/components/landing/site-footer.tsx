"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/landing/github-icon";
import { MascotLayer } from "@/components/landing/mascots/mascot-provider";
import { ShyCompanion } from "@/components/landing/mascots/shy-companion";
import { siteConfig } from "@/lib/site-config";
import { handleSectionLinkClick } from "@/lib/smooth-scroll";

const githubHref = siteConfig.githubUrl ?? siteConfig.githubProfileUrl;

const exploreLinks = [
  { label: "Approach", href: "#approach" },
  { label: "Questions", href: "#faq" },
] as const;

const tags = ["Android app", "Local-first", "No account needed"] as const;

export function SiteFooter() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-paper">
      <div className="container-page pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-[24rem] font-serif text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.4] text-paper/90">
              A calmer space to plan, focus, and make every hour count.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-paper/15 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-paper/60"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-7">
            <div>
              <ul className="space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => handleSectionLinkClick(event, link.href)}
                      className="group inline-flex items-center text-[0.88rem] text-paper/70 transition-colors duration-300 hover:text-paper"
                    >
                      <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-paper/40">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ul className="space-y-3">
                <li>
                  <a
                    href={siteConfig.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.88rem] text-paper/70 transition-colors duration-300 hover:text-paper"
                  >
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-paper/40">
                      Download APK
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.88rem] text-paper/70 transition-colors duration-300 hover:text-paper"
                  >
                    <GithubIcon className="size-3.5" />
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-paper/40">
                      GitHub
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.privacyPolicyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.88rem] text-paper/70 transition-colors duration-300 hover:text-paper"
                  >
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-paper/40">
                      Privacy policy
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Large wordmark */}
        <div className="mt-16 select-none border-t border-paper/10 pt-8 sm:mt-20">
          <p
            aria-hidden="true"
            className="font-serif text-[clamp(4.2rem,18.5vw,16.5rem)] leading-[0.86] tracking-[-0.03em] text-paper"
          >
            DeepHour<span className="text-sage"></span>
          </p>
        </div>

        <div className="relative mt-8 flex flex-col gap-4 border-t border-paper/10 py-7 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <MascotLayer
            id="shyCompanion"
            className="absolute bottom-full right-[6%] hidden h-24 w-24 overflow-hidden md:block"
          >
            <ShyCompanion tone="dark" />
          </MascotLayer>
          <p>© 2026 DeepHour. All rights reserved.</p>
          <p>Designed &amp; built by Mohit Kumar</p>
          <a
            href="#top"
            onClick={(event) => handleSectionLinkClick(event, "#top")}
            className="group inline-flex items-center gap-2 text-paper/70 transition-colors duration-300 hover:text-paper"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
