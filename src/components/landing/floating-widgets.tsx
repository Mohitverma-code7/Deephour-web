import { Check, FolderKanban, Pause } from "lucide-react";
import { cn } from "@/lib/cn";

interface WidgetProps {
  compact?: boolean;
}

export function FocusTimerWidget({ compact = false }: WidgetProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10 bg-[#1b241f]/95 text-paper shadow-float backdrop-blur-xl",
        compact ? "rounded-[1.15rem] p-2.5" : "rounded-[1.6rem] p-4",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-sage/20 blur-2xl"
      />
      <div className={cn("relative flex items-center justify-between", compact ? "gap-2" : "gap-3")}>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/55">
            <span className="size-1.5 rounded-full bg-[#a8c89a]" />
            Focus timer
          </p>
          <p
            className={cn(
              "mt-1.5 font-medium leading-none tracking-[-0.045em] tabular-nums",
              compact ? "text-[1.35rem]" : "text-[1.9rem]",
            )}
          >
            24:36
          </p>
          <p className="mt-1.5 truncate text-[0.6rem] text-paper/55">Deep work · 25 min</p>
        </div>

        <div className={cn("relative grid shrink-0 place-items-center", compact ? "size-9" : "size-14")}>
          <svg viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(246,245,240,0.12)" strokeWidth="4" />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              stroke="#a8bd9f"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="150.8"
              strokeDashoffset="38"
            />
          </svg>
          <Pause aria-hidden="true" className="relative size-3.5 fill-paper text-paper" />
        </div>
      </div>
    </div>
  );
}

const TODAY_TASKS = [
  { label: "Outline launch story", done: true },
  { label: "Prepare weekly review", done: true },
  { label: "Sketch focus dashboard", done: false },
] as const;

export function TodayTasksWidget({ compact = false }: WidgetProps) {
  return (
    <div
      className={cn(
        "border border-white/80 bg-white/92 shadow-float backdrop-blur-xl",
        compact ? "rounded-[1.15rem] p-2.5" : "rounded-[1.6rem] p-4",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className={cn(
            "font-mono uppercase text-muted",
            compact ? "text-[0.5rem] tracking-[0.14em]" : "text-[0.55rem] tracking-[0.18em]",
          )}
        >
          Today&apos;s tasks
        </p>
        <span className="text-[0.66rem] font-semibold text-sage-deep">2 of 4</span>
      </div>
      <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-ink/[0.07]">
        <div className="h-full w-1/2 rounded-full bg-sage-deep" />
      </div>
      <ul className={cn("space-y-1.5", compact ? "mt-2.5" : "mt-3")}>
        {TODAY_TASKS.map((task) => (
          <li key={task.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "grid size-3.5 shrink-0 place-items-center rounded-full border",
                task.done ? "border-sage-deep bg-sage-deep text-white" : "border-ink/20 bg-transparent",
              )}
            >
              {task.done ? <Check className="size-2.5" strokeWidth={3} /> : null}
            </span>
            <span
              className={cn(
                "truncate leading-4",
                compact ? "text-[0.61rem]" : "text-[0.68rem]",
                task.done ? "text-muted line-through decoration-ink/25" : "font-medium text-ink/85",
              )}
            >
              {task.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectWidget({ compact = false }: WidgetProps) {
  return (
    <div
      className={cn(
        "border border-ink/[0.07] bg-paper-bright/95 shadow-float backdrop-blur-xl",
        compact ? "rounded-[1.15rem] p-2.5" : "rounded-[1.6rem] p-4",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-7 place-items-center rounded-[0.65rem] bg-sage/15 text-sage-deep">
          <FolderKanban aria-hidden="true" className="size-3.5" />
        </span>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">
          Project
        </span>
      </div>
      <p className="mt-2.5 truncate text-[0.8rem] font-semibold tracking-[-0.02em] text-ink">
        Website redesign
      </p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <p
          className={cn(
            "font-semibold leading-none tracking-[-0.05em] text-ink",
            compact ? "text-[1.3rem]" : "text-[1.5rem]",
          )}
        >
          72<span className="ml-0.5 text-[0.8rem] font-medium">%</span>
        </p>
        <p className="pb-0.5 text-[0.6rem] text-muted">
          {compact ? "18/25 tasks" : "18 of 25 tasks"}
        </p>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
        <div className="h-full w-[72%] rounded-full bg-sage-deep" />
      </div>
    </div>
  );
}

const WEEK_BARS = [34, 54, 42, 68, 50, 88, 64] as const;
const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export function WeeklyFocusWidget({ compact = false }: WidgetProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-sage/25 bg-[#dde5d5]/95 shadow-float backdrop-blur-xl",
        compact ? "rounded-[1.15rem] p-2.5" : "rounded-[1.6rem] p-4",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-8 size-24 rounded-full bg-white/40 blur-2xl"
      />
      <div className="relative flex items-center justify-between">
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">This week</p>
        <span className="rounded-full border border-sage-deep/15 bg-white/50 px-2 py-0.5 text-[0.58rem] font-semibold text-sage-deep">
          +12%
        </span>
      </div>
      <p
        className={cn(
          "relative mt-2 font-semibold leading-none tracking-[-0.05em] text-ink",
          compact ? "text-[1.3rem]" : "text-[1.5rem]",
        )}
      >
        8h 40m
      </p>
      <p className="relative mt-1 text-[0.62rem] text-muted">Focused time</p>
      <div className="relative mt-3">
        <div className="flex h-8 items-end gap-1.5">
          {WEEK_BARS.map((height, index) => (
            <span
              key={`${WEEK_LABELS[index]}-${index}`}
              className={cn(
                "flex-1 rounded-full",
                index === 5 ? "bg-forest" : "bg-sage-deep/45",
              )}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-7 gap-1.5 text-center font-mono text-[0.48rem] text-muted/80">
          {WEEK_LABELS.map((label, index) => (
            <span key={`${label}-${index}`}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
