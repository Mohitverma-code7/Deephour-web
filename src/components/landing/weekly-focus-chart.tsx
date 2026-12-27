const days = [
  { label: "Mon", minutes: 70 },
  { label: "Tue", minutes: 95 },
  { label: "Wed", minutes: 60 },
  { label: "Thu", minutes: 120 },
  { label: "Fri", minutes: 85 },
  { label: "Sat", minutes: 45 },
  { label: "Sun", minutes: 30 },
] as const;

const peakMinutes = Math.max(...days.map((day) => day.minutes));

export function WeeklyFocusChart() {
  return (
    <figure className="flex items-start gap-5 sm:gap-7">
      <figcaption className="vertical-label pt-1">01 — DeepHour</figcaption>

      <div className="w-full max-w-[21rem]">
        <p className="eyebrow">Your weekly focus</p>

        <div aria-hidden="true" className="mt-7 flex h-40 items-end gap-2.5 sm:h-48 sm:gap-3">
          {days.map((day) => (
            <div key={day.label} className="flex h-full flex-1 items-end">
              <div
                className={
                  day.minutes >= 60 ? "w-full bg-forest" : "w-full bg-forest/35"
                }
                style={{ height: `${(day.minutes / peakMinutes) * 100}%` }}
              />
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="mt-2.5 flex gap-2.5 border-t border-line pt-2.5 sm:gap-3">
          {days.map((day) => (
            <span
              key={day.label}
              className="flex-1 text-center text-[0.58rem] uppercase tracking-[0.14em] text-muted"
            >
              {day.label}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-[2rem] leading-none text-ink">8h 25m</span>
          <span className="text-[0.82rem] text-muted">Time well spent.</span>
        </div>

        <p className="sr-only">
          Sample week of focus time: Monday 1 hour 10 minutes, Tuesday 1 hour 35
          minutes, Wednesday 1 hour, Thursday 2 hours, Friday 1 hour 25 minutes,
          Saturday 45 minutes, Sunday 30 minutes. Total: 8 hours 25 minutes.
        </p>
      </div>
    </figure>
  );
}
