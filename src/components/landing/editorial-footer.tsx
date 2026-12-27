"use client";

import { Logo } from "@/components/landing/logo";
import { siteConfig } from "@/lib/site-config";

const githubHref = siteConfig.githubUrl ?? siteConfig.githubProfileUrl;

export function EditorialFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between md:gap-10">
        <div>
          <a href="#top" aria-label="DeepHour home" className="inline-flex">
            <Logo markSize={26} />
          </a>
          <p className="mt-4 text-[0.74rem] leading-5 text-muted">
            © 2026 DeepHour. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-7">
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.8rem] text-muted transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={siteConfig.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.8rem] text-muted transition-colors duration-150 hover:text-ink"
          >
            Privacy
          </a>
        </nav>

      </div>
    </footer>
  );
}
