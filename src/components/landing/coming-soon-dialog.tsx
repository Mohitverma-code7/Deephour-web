"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect, useRef, type MouseEvent } from "react";
import { Logo } from "@/components/landing/logo";
import { siteConfig } from "@/lib/site-config";
import { isPlainLeftClick, scrollToSection } from "@/lib/smooth-scroll";

interface ComingSoonDialogProps {
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const included = ["No account needed", "Local-first storage", "Android app"] as const;

export function ComingSoonDialog({ open, onClose }: ComingSoonDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pendingScrollRef = useRef<string | null>(null);

  useEffect(() => {
    if (!open) {
      const pendingHref = pendingScrollRef.current;
      if (pendingHref) {
        pendingScrollRef.current = null;
        scrollToSection(pendingHref);
      }
      return;
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? [],
      ).filter((node) => node.offsetParent !== null);

      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [open, onClose]);

  function handleSeeHowItWorks(event: MouseEvent<HTMLAnchorElement>) {
    if (!isPlainLeftClick(event)) return;

    event.preventDefault();
    pendingScrollRef.current = "#approach";
    onClose();
  }

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-ink/45"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coming-soon-title"
            aria-describedby="coming-soon-description"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[28rem] overflow-y-auto border border-line bg-paper p-6 shadow-dialog sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <Logo markSize={30} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid size-9 place-items-center border border-line text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>

            <div className="mt-8">
              <span className="eyebrow">Android release · Coming soon</span>

              <h2
                id="coming-soon-title"
                className="mt-4 font-serif text-[clamp(1.7rem,5vw,2.15rem)] leading-[1.12] text-ink"
              >
                DeepHour for Android is on its way.
              </h2>
              <p
                id="coming-soon-description"
                className="mt-4 text-[0.9rem] leading-7 text-muted"
              >
                The app is not available from this site just yet. When it is, the download link
                will live here. Until then, take a look at what is inside.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 border-y border-line py-4">
                {included.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-[0.74rem] text-muted"
                  >
                    <Check aria-hidden="true" className="size-3.5 text-forest" strokeWidth={2} />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#approach"
                  onClick={handleSeeHowItWorks}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  See how it works
                </a>
                <a
                  href={siteConfig.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full sm:w-auto"
                >
                  Privacy policy
                </a>
              </div>

              <p className="mt-5 text-[0.7rem] leading-5 text-muted">
                Built local-first for Android · DeepHour v{siteConfig.appVersion}
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
