"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useState } from "react";
import { AppShowcase } from "@/components/landing/app-showcase";
import { ComingSoonDialog } from "@/components/landing/coming-soon-dialog";
import { FeaturesSection } from "@/components/landing/features";
import { FinalCTA } from "@/components/landing/final-cta";
import { FocusExperience } from "@/components/landing/focus-experience";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { ProductIntro } from "@/components/landing/product-intro";
import { TechStack } from "@/components/landing/tech-stack";
import { siteConfig } from "@/lib/site-config";

export function LandingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => setDialogOpen(false), []);

  const handleGetApp = useCallback(() => {
    if (siteConfig.downloadUrl) {
      window.open(siteConfig.downloadUrl, "_blank", "noopener,noreferrer");
      return;
    }
    openDialog();
  }, [openDialog]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <Header
        downloadUrl={siteConfig.downloadUrl}
        githubUrl={siteConfig.githubUrl}
        onGetApp={handleGetApp}
      />

      <main id="main" className="overflow-x-clip">
        <Hero githubUrl={siteConfig.githubUrl} />
        <ProductIntro />
        <FeaturesSection />
        <AppShowcase />
        <FocusExperience />
        <TechStack />
        <GitHubSection githubUrl={siteConfig.githubUrl} />
        <FinalCTA githubUrl={siteConfig.githubUrl} />
      </main>

      <Footer onGetApp={handleGetApp} />
      <ComingSoonDialog open={dialogOpen} onClose={closeDialog} />
    </MotionConfig>
  );
}
