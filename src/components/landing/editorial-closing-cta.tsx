"use client";

export function EditorialClosingCta() {
  return (
    <section>
      <div className="container-page pb-14 pt-8 sm:pb-20 sm:pt-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-16">
          <div>
            <p className="eyebrow">Start today</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.06] text-ink">
              Make time for what <span className="text-forest">matters</span>.
            </h2>
            <p className="mt-5 max-w-[30rem] text-[0.98rem] leading-8 text-muted">
              Spend less time managing your day and more time getting things done.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
