"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { footerLinks } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

interface FooterProps {
  onGetApp: () => void;
}

export function Footer({ onGetApp }: FooterProps) {
  return (
    <footer className="relative border-t border-ink/[0.07] bg-paper pb-8 pt-16 sm:pt-20">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="DeepHour home" className="inline-flex rounded-xl">
              <Logo />
            </a>
            <p className="mt-5 max-w-[22rem] text-[0.94rem] leading-[1.8] text-muted">
              A calmer space to organize your tasks, build better focus habits, and make every
              hour count.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Android app", "Local-first", "No account needed"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/[0.08] bg-paper-bright/60 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted/75">
                  {group.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...("external" in link && link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group inline-flex items-center gap-1.5 text-[0.88rem] text-ink/70 transition-colors duration-300 hover:text-ink"
                      >
                        <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-ink/25">
                          {link.label}
                        </span>
                        {"external" in link && link.external ? (
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3 text-muted/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted/75">
                Get started
              </p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#focus"
                    className="group inline-flex items-center gap-1.5 text-[0.88rem] text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-ink/25">
                      Try the focus timer
                    </span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGetApp}
                    className="group inline-flex items-center gap-1.5 text-left text-[0.88rem] text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-ink/25">
                      Get the App
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3 text-muted/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.57rem] uppercase tracking-[0.15em] text-muted/75">
            © 2026 DeepHour · Own your time
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.57rem] uppercase tracking-[0.15em] text-muted/75">
            <span>Android · v{siteConfig.appVersion}</span>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 text-ink/60 transition-colors duration-300 hover:text-ink"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
