"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/landing/logo";
import { cn } from "@/lib/cn";
import { navigation } from "@/lib/content";

interface HeaderProps {
  downloadUrl: string | null;
  githubUrl: string | null;
  onGetApp: () => void;
}

const MENU_FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header({ downloadUrl, githubUrl, onGetApp }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    menu?.querySelector<HTMLElement>(MENU_FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = [
        toggle,
        ...Array.from(menu?.querySelectorAll<HTMLElement>(MENU_FOCUSABLE) ?? []),
      ].filter((node): node is HTMLElement => node !== null && node.offsetParent !== null);

      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !nodes.includes(active as HTMLElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      const active = document.activeElement;
      if (active instanceof HTMLElement && menu?.contains(active)) {
        toggle?.focus();
      }
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,box-shadow] duration-500",
          scrolled || menuOpen
            ? "border-b border-ink/[0.07] bg-paper/85 shadow-[0_18px_40px_-34px_rgba(25,27,24,0.5)] backdrop-blur-xl"
            : "border-b border-transparent bg-paper/45 backdrop-blur-md",
        )}
      >
        <div className="container-page flex h-[var(--nav-height)] items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="DeepHour home"
            onClick={closeMenu}
            className="rounded-xl transition-opacity duration-300 hover:opacity-80"
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-[0.86rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-ink/50 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-[0.86rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                GitHub
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-ink/50 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ) : (
              <a
                href="#github"
                className="group relative rounded-full px-4 py-2 text-[0.86rem] font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                GitHub
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-ink/50 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2">
            {downloadUrl ? (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm hidden sm:inline-flex"
              >
                Get the App
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onGetApp}
                className="btn btn-primary btn-sm hidden sm:inline-flex"
              >
                Get the App
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </button>
            )}

            <button
              ref={toggleRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-paper/60 text-ink transition-colors duration-300 hover:bg-white lg:hidden"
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
            ref={menuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-x-hidden overflow-y-auto bg-paper px-6 pb-8 pt-[calc(var(--nav-height)+1.25rem)] lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 top-28 size-[22rem] rounded-full bg-sage/20 blur-3xl"
            />
            <nav aria-label="Mobile" className="relative flex flex-col">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between border-b border-ink/10 py-5 text-[2rem] font-medium tracking-[-0.045em] text-ink"
                >
                  {item.label}
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
              {githubUrl ? (
                <motion.a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between border-b border-ink/10 py-5 text-[2rem] font-medium tracking-[-0.045em] text-ink"
                >
                  GitHub
                  <ArrowUpRight aria-hidden="true" className="size-6 text-muted" />
                </motion.a>
              ) : (
                <motion.a
                  href="#github"
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between border-b border-ink/10 py-5 text-[2rem] font-medium tracking-[-0.045em] text-ink"
                >
                  GitHub
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-muted">04</span>
                </motion.a>
              )}
            </nav>

            <div className="relative mt-auto pt-10">
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                  className="btn btn-primary btn-lg w-full"
                >
                  Get the App
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    toggleRef.current?.focus();
                    onGetApp();
                  }}
                  className="btn btn-primary btn-lg w-full"
                >
                  Get the App
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </button>
              )}
              <p className="mt-4 text-center text-xs leading-relaxed text-muted">
                Android · Local-first · No account needed
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
