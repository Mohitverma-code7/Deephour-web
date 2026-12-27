"use client";

import { Pause, Play, RotateCcw, TimerReset } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { cn } from "@/lib/cn";
import { focusSteps } from "@/lib/content";

type TimerStatus = "idle" | "running" | "paused" | "complete";

const DURATIONS = [15, 25, 45, 60, 90] as const;
const RADIUS = 148;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function nowMs() {
  return Date.now();
}

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

const statusCopy: Record<TimerStatus, { label: string; hint: string }> = {
  idle: { label: "Focus timer", hint: "Ready when you are." },
  running: { label: "Deep work in progress", hint: "Stay with one thing." },
  paused: { label: "Session paused", hint: "Paused. Return when ready." },
  complete: { label: "Session complete", hint: "Well held. Notice how that felt." },
};

const footNotes = [
  { Icon: TimerReset, label: "15–90 minute blocks" },
  { Icon: Play, label: "Pause & resume" },
  { Icon: RotateCcw, label: "Timestamp-based timing" },
] as const;

function FocusTimerDemo() {
  const [duration, setDuration] = useState<number>(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [status, setStatus] = useState<TimerStatus>("idle");
  const endsAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (status !== "running") return;

    const tick = () => {
      const endsAt = endsAtRef.current;
      if (endsAt === null) return;
      const next = Math.max(0, Math.ceil((endsAt - nowMs()) / 1000));
      setRemaining(next);
      if (next <= 0) {
        endsAtRef.current = null;
        setStatus("complete");
      }
    };

    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [status]);

  function startOrResume() {
    if (remaining <= 0) return;
    endsAtRef.current = nowMs() + remaining * 1000;
    setStatus("running");
  }

  function pause() {
    if (status !== "running") return;
    const endsAt = endsAtRef.current;
    endsAtRef.current = null;
    const next = endsAt === null ? remaining : Math.max(0, Math.ceil((endsAt - nowMs()) / 1000));
    setRemaining(next);
    setStatus(next <= 0 ? "complete" : "paused");
  }

  function reset(nextDuration = duration) {
    endsAtRef.current = null;
    setRemaining(nextDuration * 60);
    setStatus("idle");
  }

  function chooseDuration(minutes: number) {
    if (status === "running") return;
    setDuration(minutes);
    reset(minutes);
  }

  function handlePrimary() {
    if (status === "running") {
      pause();
    } else if (status === "complete") {
      reset();
    } else {
      startOrResume();
    }
  }

  const totalSeconds = duration * 60;
  const progress = totalSeconds > 0 ? Math.min(1, Math.max(0, remaining / totalSeconds)) : 0;
  const copy = statusCopy[status];

  return (
    <div className="bg-grain relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-forest p-5 text-paper shadow-[0_45px_90px_-50px_rgba(15,17,14,0.8)] sm:rounded-[2.5rem] sm:p-8 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-sage/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 size-72 rounded-full bg-[#a8bf9e]/10 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper/55">
          <span
            className={cn(
              "size-1.5 rounded-full bg-sage-soft",
              status === "running" && "dot-pulse",
            )}
          />
          Focus session
        </p>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-paper/45">
          Interactive preview · runs locally
        </span>
      </div>

      <div className="relative mx-auto mt-7 flex max-w-[25rem] flex-col items-center sm:mt-8">
        <div className="relative grid size-[248px] place-items-center sm:size-[296px]">
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-[14px] rounded-full border border-white/[0.06] bg-white/[0.025]",
              status === "running" && "focus-breathe",
            )}
          />
          <svg viewBox="0 0 340 340" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle
              cx="170"
              cy="170"
              r={RADIUS}
              fill="none"
              stroke="rgba(246,245,240,0.085)"
              strokeWidth="5"
            />
            <circle
              cx="170"
              cy="170"
              r={RADIUS}
              fill="none"
              stroke={status === "paused" ? "#c8a585" : "#b7cab0"}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              className="transition-[stroke-dashoffset,stroke] duration-300 ease-linear"
            />
          </svg>

          <div className="relative flex flex-col items-center px-8 text-center">
            <p
              className={cn(
                "font-mono text-[0.55rem] uppercase tracking-[0.18em]",
                status === "complete"
                  ? "text-sage-soft"
                  : status === "paused"
                    ? "text-clay"
                    : "text-paper/45",
              )}
            >
              {copy.label}
            </p>
            <p
              role="timer"
              aria-live="off"
              aria-label={`${formatTime(remaining)} remaining`}
              className="mt-2.5 text-[3.3rem] font-medium leading-none tracking-[-0.06em] tabular-nums text-paper sm:text-[3.9rem]"
            >
              {formatTime(remaining)}
            </p>
            <div role="status" aria-live="polite" className="mt-3">
              <p className="text-[0.72rem] text-paper/55">{copy.hint}</p>
            </div>
          </div>
        </div>

        <div className="mt-7 w-full sm:mt-8">
          <p id="duration-label" className="text-center font-mono text-[0.54rem] uppercase tracking-[0.18em] text-paper/40">
            Session length · {duration} min
          </p>
          <div
            role="group"
            aria-labelledby="duration-label"
            className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
          >
            {DURATIONS.map((minutes) => {
              const selected = minutes === duration;
              return (
                <button
                  key={minutes}
                  type="button"
                  aria-pressed={selected}
                  disabled={status === "running"}
                  onClick={() => chooseDuration(minutes)}
                  className={cn(
                    "min-w-[3.2rem] rounded-full border px-3.5 py-2 text-[0.72rem] font-medium tabular-nums transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45",
                    selected
                      ? "border-paper bg-paper text-forest shadow-[0_8px_18px_-10px_rgba(0,0,0,0.6)]"
                      : "border-white/10 bg-white/[0.025] text-paper/60 hover:border-white/25 hover:text-paper",
                  )}
                >
                  {minutes}m
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handlePrimary}
              className="btn btn-light btn-lg group w-full min-w-[12rem] sm:w-auto"
            >
              {status === "running" ? (
                <Pause aria-hidden="true" className="size-4 fill-current" />
              ) : status === "complete" ? (
                <RotateCcw aria-hidden="true" className="size-4" />
              ) : (
                <Play aria-hidden="true" className="size-4 fill-current" />
              )}
              {status === "idle"
                ? "Start focus"
                : status === "running"
                  ? "Pause session"
                  : status === "paused"
                    ? "Resume session"
                    : "Go again"}
            </button>

            {status === "running" || status === "paused" ? (
              <button
                type="button"
                onClick={() => reset()}
                className="btn btn-outline-light btn-lg w-full sm:w-auto"
              >
                <RotateCcw aria-hidden="true" className="size-4" />
                Reset
              </button>
            ) : null}
          </div>

          <p className="mt-4 text-center text-[0.7rem] leading-5 text-paper/40">
            Linked task: <span className="text-paper/65">Read notes on deep work</span>
          </p>
        </div>
      </div>

      <ul className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-5">
        {footNotes.map(({ Icon, label }) => (
          <li key={label} className="flex items-center gap-2 text-[0.66rem] text-paper/45">
            <Icon aria-hidden="true" className="size-3.5 text-sage-soft/75" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FocusExperience() {
  return (
    <section id="focus" className="relative overflow-hidden bg-paper py-24 sm:py-32 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-36 size-[34rem] rounded-full border border-ink/[0.045]"
      />
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionLabel index="04" label="The focus loop" />
            <h2 className="display-heading mt-7 max-w-[48rem] text-[clamp(2.7rem,6.2vw,5.25rem)]">
              A quiet ritual for{" "}
              <span className="block">
                getting <span className="text-sage-deep">started.</span>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2 xl:pl-6">
            <p className="text-pretty max-w-[24rem] text-[1rem] leading-[1.8] text-muted lg:ml-auto">
              DeepHour keeps the path to focus short. Choose one thing, protect the block, then
              make it useful — the app handles the rest quietly in the background.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          <Reveal className="lg:col-span-7">
            <FocusTimerDemo />
          </Reveal>

          <div className="space-y-3.5 lg:col-span-5">
            {focusSteps.map((step, index) => (
              <Reveal key={step.index} delay={0.08 * index}>
                <article className="group rounded-[1.6rem] border border-ink/[0.07] bg-paper-bright p-5 transition-colors duration-300 hover:border-ink/15 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-sage-deep/15 bg-sage/10 font-mono text-[0.64rem] tracking-[0.08em] text-sage-deep">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="text-[1.25rem] font-semibold leading-tight tracking-[-0.035em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[0.91rem] leading-[1.7] text-muted">{step.text}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <p className="flex items-start gap-2.5 px-2 pt-2 text-[0.76rem] leading-5 text-muted">
                <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-sage-deep" />
                The timer above is a browser preview. Your real sessions live in DeepHour on
                Android — no account, no cloud, no noise.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
