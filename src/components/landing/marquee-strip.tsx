import { marqueeWords } from "@/lib/landing-content";

function Star({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={className}
    >
      <path d="M12 1.5v21M1.5 12h21M4.6 4.6l14.8 14.8M19.4 4.6 4.6 19.4" />
    </svg>
  );
}

function MarqueeGroup({ muted = false }: { muted?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={muted || undefined}>
      {marqueeWords.map((word, index) => (
        <span key={word} className="flex shrink-0 items-center">
          {index % 2 === 0 ? (
            <span className="px-6 font-serif text-[clamp(2.1rem,4.8vw,4rem)] italic leading-none text-cream sm:px-10">
              {word}
            </span>
          ) : (
            <span className="px-6 text-[clamp(1.15rem,2.7vw,2.2rem)] font-medium uppercase leading-none tracking-[-0.015em] text-cream/85 sm:px-10">
              {word}
            </span>
          )}
          <Star className="size-4 shrink-0 text-sage-soft sm:size-5" />
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip() {
  return (
    <section
      aria-label="DeepHour values: focus, clarity, intention, balance, simplicity"
      className="relative z-0 shrink-0 overflow-hidden border-b border-ink/15 bg-forest py-3 sm:py-4"
    >
      <div className="marquee-track items-center">
        <MarqueeGroup />
        <MarqueeGroup muted />
      </div>
    </section>
  );
}
