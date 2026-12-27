const features = [
  {
    index: "01",
    title: "Organize your tasks.",
    text: "Keep your tasks in one place and plan your priorities.",
  },
  {
    index: "02",
    title: "Focus with a timer.",
    text: "Use the Pomodoro timer to stay focused for longer.",
  },
  {
    index: "03",
    title: "Track your progress.",
    text: "See your productivity grow with clear insights.",
  },
] as const;

export function EditorialFeatures() {
  return (
    <section id="features" className="border-b border-line">
      <div className="container-page py-14 sm:py-20">
        <p className="eyebrow">Features</p>

        <div className="mt-10 grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map((feature) => (
            <article
              key={feature.index}
              className="py-8 first:pt-0 last:pb-0 md:px-9 md:py-1 md:first:pl-0 md:last:pr-0"
            >
              <span className="text-[0.64rem] uppercase tracking-[0.28em] text-muted">
                {feature.index}
              </span>
              <h2 className="mt-4 font-serif text-[1.55rem] leading-snug text-ink">
                {feature.title}
              </h2>
              <p className="mt-3 max-w-[19rem] text-[0.9rem] leading-7 text-muted">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
