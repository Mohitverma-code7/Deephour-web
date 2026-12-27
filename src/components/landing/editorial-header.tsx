"use client";

import { Logo } from "@/components/landing/logo";
import { siteConfig } from "@/lib/site-config";

const githubHref = siteConfig.githubUrl ?? siteConfig.githubProfileUrl;

const links = [
  { label: "Home", href: "#top" },
  { label: "Features", href: "#features" },
] as const;

export function EditorialHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#top" aria-label="DeepHour home" className="shrink-0">
            <Logo markSize={28} />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[0.82rem] text-muted transition-colors duration-150 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.82rem] text-muted transition-colors duration-150 hover:text-ink"
            >
              GitHub
            </a>
          </nav>

        </div>

        <nav
          aria-label="Primary mobile"
          className="flex items-center gap-6 border-t border-line py-3 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
