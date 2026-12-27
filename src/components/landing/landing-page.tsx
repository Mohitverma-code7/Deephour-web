"use client";

import { useCallback, useState } from "react";
import { ComingSoonDialog } from "@/components/landing/coming-soon-dialog";
import { EditorialClosingCta } from "@/components/landing/editorial-closing-cta";
import { EditorialFaq } from "@/components/landing/editorial-faq";
import { EditorialFeatures } from "@/components/landing/editorial-features";
import { EditorialFooter } from "@/components/landing/editorial-footer";
import { EditorialHeader } from "@/components/landing/editorial-header";
import { EditorialHero } from "@/components/landing/editorial-hero";

export function LandingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => setDialogOpen(false), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-sm focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <EditorialHeader />

      <main id="main">
        <EditorialHero onGetApp={openDialog} />
        <EditorialFeatures />
        <EditorialFaq />
        <EditorialClosingCta />
      </main>

      <EditorialFooter />
      <ComingSoonDialog open={dialogOpen} onClose={closeDialog} />
    </>
  );
}
