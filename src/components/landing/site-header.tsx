"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AppButton } from "@/components/landing/app-button";
import { GithubIcon } from "@/components/landing/github-icon";
import { Logo } from "@/components/landing/logo";
import { navLinks } from "@/lib/landing-content";
import { siteConfig } from "@/lib/site-config";
import { isPlainLeftClick, scrollToSection } from "@/lib/smooth-scroll";

const githubHref = siteConfig.githubUrl ?? siteConfig.githubProfileUrl;

interface SiteHeaderProps {
  onGetApp: () => void;
}

export function SiteHeader({ onGetApp }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pendingScrollRef = useRef<string | null>(null);

  useEffect(() => {
    if (!menuOpen) {
      const pendingHref = pendingScrollRef.current;
      if (pendingHref) {
        pendingScrollRef.current = null;
        scrollToSection(pendingHref);
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a[href], button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    const panel = panelRef.current;

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      const active = document.activeElement;
      if (active instanceof HTMLElement && panel?.contains(active)) {
        toggleRef.current?.focus();
      }
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSectionNavigation(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPlainLeftClick(event)) return;

    event.preventDefault();

    if (menuOpen) {
      pendingScrollRef.current = href;
      closeMenu();
      return;
    }

    scrollToSection(href);
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
        <div className="container-page flex h-[var(--nav-height)] items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="DeepHour home"
            onClick={(event) => handleSectionNavigation(event, "#top")}
            className="shrink-0 transition-opacity duration-300 hover:opacity-75"
          >
            <Logo markSize={28} />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleSectionNavigation(event, link.href)}
                className="group relative px-4 py-2 text-[0.82rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-forest transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1.5 px-4 py-2 text-[0.82rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
            >
              <GithubIcon className="size-3.5" />
              GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex">
              <AppButton onGetApp={onGetApp} size="sm" />
            </span>

            <button
              ref={toggleRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper lg:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-6 pb-8 pt-[calc(var(--nav-height)+1.5rem)] lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-24 -z-10 size-[22rem] rounded-full border border-sage/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-40 -z-10 size-[16rem] rounded-full border border-sage/30"
            />

            <nav aria-label="Mobile" className="relative flex flex-col border-t border-ink/10">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleSectionNavigation(event, link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline justify-between border-b border-ink/10 py-5 font-serif text-[2.1rem] leading-none text-ink"
                >
                  {link.label}
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline justify-between border-b border-ink/10 py-5 font-serif text-[2.1rem] leading-none text-ink"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="size-6 text-muted" />
              </motion.a>
            </nav>

            <div className="relative mt-auto pt-10">
              <AppButton onGetApp={onGetApp} size="lg" className="w-full [&>*]:w-full" />
              <p className="mt-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                Android · Local-first · No account needed
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
