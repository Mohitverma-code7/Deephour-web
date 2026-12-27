"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Check, Smartphone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/landing/logo";
import { siteConfig } from "@/lib/site-config";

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

  useEffect(() => {
    if (!open) return;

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
            transition={{ duration: 0.32 }}
            className="absolute inset-0 bg-forest/65 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coming-soon-title"
            aria-describedby="coming-soon-description"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="bg-grain relative max-h-[calc(100dvh-2rem)] w-full max-w-[30rem] overflow-y-auto rounded-[2rem] border border-white/50 bg-paper p-6 shadow-[0_50px_100px_-32px_rgba(8,12,9,0.7)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-sage/20 blur-3xl"
            />

            <div className="relative flex items-center justify-between gap-4">
              <Logo markSize={36} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid size-10 place-items-center rounded-full border border-ink/10 bg-paper-bright/70 text-ink/70 transition-colors duration-300 hover:border-ink/20 hover:bg-white hover:text-ink"
              >
                <X aria-hidden="true" className="size-[1.05rem]" />
              </button>
            </div>

            <div className="relative mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-sage-deep/15 bg-sage/10 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-sage-deep">
                <Smartphone aria-hidden="true" className="size-3.5" />
                Android release · Coming soon
              </span>

              <h2
                id="coming-soon-title"
                className="mt-5 text-[clamp(2rem,6vw,2.65rem)] font-medium leading-[1.02] tracking-[-0.052em] text-ink"
              >
                DeepHour for Android is on its way.
              </h2>
              <p
                id="coming-soon-description"
                className="mt-4 text-[0.95rem] leading-[1.8] text-muted"
              >
                The app isn’t available to download from this site just yet. When it is, the
                download link will live right here. Until then, take a look at what’s inside.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 border-y border-ink/[0.08] py-4">
                {included.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-[0.76rem] text-ink/65"
                  >
                    <Check aria-hidden="true" className="size-3.5 text-sage-deep" strokeWidth={2.2} />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#showcase"
                  onClick={onClose}
                  className="btn btn-primary btn-lg group w-full sm:w-auto"
                >
                  Explore DeepHour
                  <ArrowDown
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
                <a
                  href={siteConfig.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg w-full sm:w-auto"
                >
                  Privacy policy
                </a>
              </div>

              <p className="mt-5 text-center text-[0.72rem] leading-5 text-muted/80 sm:text-left">
                Built local-first for Android · DeepHour v{siteConfig.appVersion}
              </p>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
