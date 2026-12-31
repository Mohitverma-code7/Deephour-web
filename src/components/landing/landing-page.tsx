"use client";

import { useCallback, useState, type MouseEvent } from "react";
import { ComingSoonDialog } from "@/components/landing/coming-soon-dialog";
import { DarkSection } from "@/components/landing/dark-section";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { MascotProvider } from "@/components/landing/mascots/mascot-provider";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { isPlainLeftClick, scrollToSection } from "@/lib/smooth-scroll";

export function LandingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => setDialogOpen(false), []);

  function handleSkipToContent(event: MouseEvent<HTMLAnchorElement>) {
    if (!isPlainLeftClick(event)) return;

    event.preventDefault();
    scrollToSection("#main");
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <MascotProvider>
      <>
      <a
        href="#main"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <SiteHeader onGetApp={openDialog} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <HowItWorks />
        <DarkSection />
        <FaqSection />
      </main>

      <SiteFooter />
      <ComingSoonDialog open={dialogOpen} onClose={closeDialog} />
      </>
    </MascotProvider>
  );
}
