import { Check, Folder, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

/* ————————————————————————————————————————————————
   Small, purpose-built interface previews for each feature card.
   These are coded illustrations, not app screenshots.
   ———————————————————————————————————————————————— */

export function FocusTimerVisual() {
  const presets = [15, 25, 45, 60, 90];

  return (
    <div className="flex flex-col items-center">
      <div className="relative grid size-[168px] place-items-center sm:size-[184px]">
        <div className="absolute inset-[8px] rounded-full border border-white/[0.07] bg-white/[0.035]" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <circle cx="100" cy="100" r="89" fill="none" stroke="rgba(246,245,240,0.09)" strokeWidth="4.5" />
          <circle
            cx="100"
            cy="100"
            r="89"
            fill="none"
            stroke="#a8bf9e"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="559.2"
            strokeDashoffset="112"
          />
        </svg>
        <div className="relative text-center">
          <p className="text-[2.45rem] font-medium leading-none tracking-[-0.055em] tabular-nums text-paper sm:text-[2.7rem]">
            24:36
          </p>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper/55">
            <span className="dot-pulse size-1.5 rounded-full bg-[#a8c89a]" />
            Focusing
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
        {presets.map((minutes) => (
          <span
            key={minutes}
            className={cn(
              "rounded-full border px-2.5 py-1.5 text-[0.63rem] font-medium tabular-nums transition-colors",
              minutes === 25
                ? "border-[#a8bf9e]/50 bg-[#a8bf9e]/15 text-[#c7d8c0]"
                : "border-white/[0.09] text-paper/45",
            )}
          >
            {minutes}m
          </span>
        ))}
      </div>

      <div className="mt-3.5 flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3.5 py-1.5 text-[0.66rem] text-paper/60">
        <span className="grid size-3.5 place-items-center rounded-[0.3rem] border border-[#a8bf9e]/60 text-[#a8bf9e]">
          <Check aria-hidden="true" className="size-2.5" strokeWidth={3} />
        </span>
        Read notes on deep work
      </div>
    </div>
  );
}

const taskRows = [
  { title: "Design review for landing page", priority: "High", done: false },
  { title: "Write launch announcement", priority: "Medium", done: true },
  { title: "Plan next week’s priorities", priority: "Low", done: false },
] as const;

const priorityStyle: Record<string, string> = {
  High: "bg-[#f2e4da] text-[#99694c]",
  Medium: "bg-[#e7ecdf] text-sage-deep",
  Low: "bg-ink/[0.055] text-muted",
};

export function TasksVisual() {
  return (
    <div className="rounded-[1.35rem] border border-ink/[0.06] bg-white p-3.5 shadow-[0_22px_42px_-34px_rgba(25,27,24,0.45)] sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.72rem] font-semibold tracking-[-0.01em] text-ink">Today&apos;s tasks</p>
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">1 of 3 done</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
        <div className="h-full w-1/3 rounded-full bg-sage-deep" />
      </div>

      <ul className="mt-3.5 space-y-2">
        {taskRows.map((task) => (
          <li
            key={task.title}
            className="flex items-center gap-2.5 rounded-[0.85rem] border border-ink/[0.055] bg-paper-bright px-3 py-2.5"
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-4 shrink-0 place-items-center rounded-full border",
                task.done ? "border-sage-deep bg-sage-deep text-white" : "border-ink/20",
              )}
            >
              {task.done ? <Check className="size-2.5" strokeWidth={3} /> : null}
            </span>
            <span
              className={cn(
                "min-w-0 flex-1 text-[0.7rem] font-medium leading-[1.35] line-clamp-3 break-words",
                task.done ? "text-muted line-through decoration-ink/25" : "text-ink/90",
              )}
            >
              {task.title}
            </span>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.08em]",
                priorityStyle[task.priority],
              )}
            >
              {task.priority}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectsVisual() {
  return (
    <div className="space-y-2.5">
      <div className="rounded-[1.2rem] border border-ink/[0.06] bg-white/85 p-3.5 shadow-[0_20px_36px_-30px_rgba(25,27,24,0.45)]">
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-[0.65rem] bg-sage/15 text-sage-deep">
            <Folder aria-hidden="true" className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.74rem] font-semibold tracking-[-0.015em] text-ink">
              Website redesign
            </p>
            <p className="mt-0.5 text-[0.58rem] text-muted">18 of 25 tasks complete</p>
          </div>
          <span className="text-[0.72rem] font-semibold tabular-nums text-sage-deep">72%</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
          <div className="h-full w-[72%] rounded-full bg-sage-deep" />
        </div>
      </div>

      <div className="rounded-[1.2rem] border border-ink/[0.06] bg-paper-bright/70 p-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-[0.65rem] bg-[#f0e7dc] text-[#99694c]">
            <Folder aria-hidden="true" className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.74rem] font-semibold tracking-[-0.015em] text-ink">
              Launch campaign
            </p>
            <p className="mt-0.5 text-[0.58rem] text-muted">4 of 9 tasks complete</p>
          </div>
          <span className="text-[0.72rem] font-semibold tabular-nums text-muted">44%</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
          <div className="h-full w-[44%] rounded-full bg-clay/80" />
        </div>
      </div>
    </div>
  );
}

const scheduleDays = [
  { day: "M", date: "21" },
  { day: "T", date: "22" },
  { day: "W", date: "23" },
  { day: "T", date: "24" },
  { day: "F", date: "25" },
  { day: "S", date: "26" },
  { day: "S", date: "27" },
] as const;

const scheduleRows = [
  { time: "09:00", title: "Outline launch story" },
  { time: "12:00", title: "Prepare weekly review" },
  { time: "15:00", title: "Sketch dashboard" },
] as const;

export function ScheduleVisual() {
  return (
    <div className="rounded-[1.35rem] border border-ink/[0.06] bg-white/90 p-3.5 shadow-[0_22px_42px_-36px_rgba(25,27,24,0.42)]">
      <div className="flex items-center justify-between gap-1">
        {scheduleDays.map((item, index) => {
          const active = index === 6;
          return (
            <div key={`${item.day}-${item.date}`} className="flex flex-1 flex-col items-center gap-1">
              <span className="font-mono text-[0.48rem] text-muted/80">{item.day}</span>
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-full text-[0.63rem] font-medium tabular-nums",
                  active ? "bg-forest text-paper" : "text-ink/70",
                )}
              >
                {item.date}
              </span>
            </div>
          );
        })}
      </div>

      <div className="my-3 h-px bg-ink/[0.07]" />

      <div className="space-y-2">
        {scheduleRows.map((row) => (
          <div key={row.time} className="flex items-center gap-2.5 rounded-[0.8rem] bg-paper/75 px-2.5 py-2">
            <span className="w-9 shrink-0 font-mono text-[0.55rem] text-muted">{row.time}</span>
            <span aria-hidden="true" className="h-4 w-[2px] rounded-full bg-sage/60" />
            <span className="truncate text-[0.68rem] font-medium text-ink/85">{row.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const historyRows = [
  { date: "Today · 10:40", title: "Read notes on deep work", length: "25 min", status: "Completed" },
  { date: "Yesterday · 16:05", title: "Sketch focus dashboard", length: "45 min", status: "Completed" },
  { date: "Dec 24 · 09:15", title: "Outline launch story", length: "12 min", status: "Cancelled" },
] as const;

export function HistoryVisual() {
  return (
    <div className="overflow-hidden rounded-[1.35rem] border border-ink/[0.06] bg-white/70">
      <div className="flex items-center gap-2 border-b border-ink/[0.06] px-3.5 py-2.5">
        <span className="rounded-full bg-forest px-2.5 py-1 text-[0.54rem] font-medium text-paper">All</span>
        <span className="px-1 text-[0.54rem] text-muted">Completed</span>
        <span className="px-1 text-[0.54rem] text-muted">Cancelled</span>
      </div>
      <ul className="divide-y divide-ink/[0.055]">
        {historyRows.map((row) => {
          const completed = row.status === "Completed";
          return (
            <li key={row.title} className="flex items-center gap-3 px-3.5 py-3">
              <span
                aria-hidden="true"
                className={cn(
                  "size-2 shrink-0 rounded-full",
                  completed ? "bg-sage-deep" : "bg-clay",
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[0.69rem] font-medium leading-[1.35] line-clamp-2 break-words text-ink/90">
                  {row.title}
                </p>
                <p className="mt-0.5 text-[0.55rem] text-muted">{row.date}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[0.62rem] font-medium tabular-nums text-ink/75">{row.length}</p>
                <p
                  className={cn(
                    "mt-0.5 text-[0.5rem] font-semibold",
                    completed ? "text-sage-deep" : "text-[#a17458]",
                  )}
                >
                  {row.status}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const insightBars = [38, 52, 44, 62, 48, 72, 56, 83, 64, 92, 70, 78] as const;

export function InsightsVisual() {
  return (
    <div className="rounded-[1.45rem] border border-ink/[0.06] bg-white/92 p-4 shadow-[0_24px_46px_-36px_rgba(25,27,24,0.45)] sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.17em] text-muted">Total focus time</p>
          <p className="mt-1.5 text-[2rem] font-semibold leading-none tracking-[-0.055em] text-ink">7h 30m</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-2.5 py-1 text-[0.58rem] font-semibold text-sage-deep">
          <Sparkles aria-hidden="true" className="size-3" />
          18% vs previous 30D
        </span>
      </div>

      <div className="mt-5 flex h-24 items-end gap-1.5 sm:gap-2" aria-hidden="true">
        {insightBars.map((height, index) => (
          <span
            key={index}
            className={cn(
              "flex-1 rounded-t-[0.35rem]",
              index === 9 ? "bg-forest" : index % 3 === 0 ? "bg-sage-deep/75" : "bg-sage/45",
            )}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[0.48rem] uppercase tracking-[0.12em] text-muted/70">
        <span>Week 1</span>
        <span>Week 2</span>
        <span>Week 3</span>
        <span>Today</span>
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-ink/[0.07] rounded-[0.95rem] bg-paper/80 px-1 py-2.5">
        {[
          ["Sessions", "18"],
          ["Avg session", "25m"],
          ["Best day", "Thu"],
        ].map(([label, value]) => (
          <div key={label} className="px-2.5 text-center">
            <p className="text-[0.55rem] text-muted">{label}</p>
            <p className="mt-1 text-[0.85rem] font-semibold tabular-nums tracking-[-0.02em] text-ink">
              {value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReflectionVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -right-1 -top-2 hidden rotate-3 rounded-[1.15rem] border border-sage-deep/10 bg-paper-bright/55 p-4 sm:block sm:w-[88%]"
      >
        <div className="h-2 w-24 rounded-full bg-ink/[0.06]" />
        <div className="mt-2 h-2 w-36 rounded-full bg-ink/[0.05]" />
      </div>

      <div className="relative rounded-[1.35rem] border border-white/70 bg-white/80 p-4 shadow-[0_24px_42px_-34px_rgba(45,65,50,0.45)] backdrop-blur-sm sm:w-[94%] -rotate-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.72rem] font-semibold tracking-[-0.01em] text-ink">Session reflection</p>
          <span className="rounded-full bg-sage/15 px-2.5 py-1 text-[0.55rem] font-semibold text-sage-deep">
            4 / 5 · Good
          </span>
        </div>

        <p className="mt-4 text-[0.58rem] font-medium uppercase tracking-[0.13em] text-muted">
          How focused did you feel?
        </p>
        <div className="mt-2 flex items-center gap-2" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((level) => (
            <span
              key={level}
              className={cn(
                "size-5 rounded-full border",
                level <= 4
                  ? "border-sage-deep bg-sage-deep shadow-[inset_0_0_0_3px_rgba(255,255,255,0.35)]"
                  : "border-ink/15 bg-transparent",
              )}
            />
          ))}
          <span className="ml-1 text-[0.58rem] text-muted">In the zone</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[0.55rem] uppercase tracking-[0.13em] text-muted">What did you work on?</p>
            <p className="mt-1.5 rounded-[0.7rem] border border-ink/[0.06] bg-paper/75 px-2.5 py-2 text-[0.65rem] font-medium text-ink/85">
              Landing page structure
            </p>
          </div>
          <div>
            <p className="text-[0.55rem] uppercase tracking-[0.13em] text-muted">What did you accomplish?</p>
            <p className="mt-1.5 rounded-[0.7rem] border border-ink/[0.06] bg-paper/75 px-2.5 py-2 text-[0.65rem] font-medium text-ink/85">
              Finished the first section
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
