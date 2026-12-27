import {
  BarChart3,
  CalendarDays,
  Folder,
  History,
  ListTodo,
  PencilLine,
  Timer,
} from "lucide-react";
import {
  FocusTimerVisual,
  HistoryVisual,
  InsightsVisual,
  ProjectsVisual,
  ReflectionVisual,
  ScheduleVisual,
  TasksVisual,
} from "@/components/landing/feature-visuals";
import { Reveal } from "@/components/landing/reveal";
import { SectionLabel } from "@/components/landing/section-label";
import { cn } from "@/lib/cn";
import { features, type FeatureKey } from "@/lib/content";

const featureMeta: Record<
  FeatureKey,
  {
    Icon: typeof Timer;
    visual: React.ReactNode;
    span: string;
    card: string;
    iconBox: string;
    title: string;
    copy: string;
    note: string;
    index: string;
    visualWrap?: string;
  }
> = {
  timer: {
    Icon: Timer,
    visual: <FocusTimerVisual />,
    span: "md:col-span-7",
    card: "border-white/[0.07] bg-forest text-paper",
    iconBox: "border-white/10 bg-white/[0.055] text-[#c7d8c0]",
    title: "text-paper",
    copy: "text-paper/60",
    note: "border-white/10 bg-white/[0.04] text-paper/55",
    index: "text-paper/35",
  },
  tasks: {
    Icon: ListTodo,
    visual: <TasksVisual />,
    span: "md:col-span-5",
    card: "border-ink/[0.07] bg-paper-bright",
    iconBox: "border-ink/[0.07] bg-paper text-sage-deep",
    title: "text-ink",
    copy: "text-muted",
    note: "border-ink/[0.08] bg-paper text-muted",
    index: "text-ink/30",
  },
  projects: {
    Icon: Folder,
    visual: <ProjectsVisual />,
    span: "md:col-span-6 lg:col-span-4",
    card: "border-ink/[0.06] bg-surface",
    iconBox: "border-ink/[0.06] bg-paper-bright/70 text-sage-deep",
    title: "text-ink",
    copy: "text-muted",
    note: "border-ink/[0.08] bg-paper-bright/60 text-muted",
    index: "text-ink/30",
  },
  schedule: {
    Icon: CalendarDays,
    visual: <ScheduleVisual />,
    span: "md:col-span-6 lg:col-span-4",
    card: "border-ink/[0.07] bg-paper-bright",
    iconBox: "border-ink/[0.07] bg-paper text-sage-deep",
    title: "text-ink",
    copy: "text-muted",
    note: "border-ink/[0.08] bg-paper text-muted",
    index: "text-ink/30",
  },
  history: {
    Icon: History,
    visual: <HistoryVisual />,
    span: "md:col-span-12 lg:col-span-4",
    card: "border-ink/[0.06] bg-[#e8ece2]",
    iconBox: "border-ink/[0.06] bg-paper-bright/65 text-sage-deep",
    title: "text-ink",
    copy: "text-muted",
    note: "border-ink/[0.08] bg-paper-bright/50 text-muted",
    index: "text-ink/30",
  },
  insights: {
    Icon: BarChart3,
    visual: <InsightsVisual />,
    span: "md:col-span-7",
    card: "border-ink/[0.07] bg-paper-bright",
    iconBox: "border-ink/[0.07] bg-paper text-sage-deep",
    title: "text-ink",
    copy: "text-muted",
    note: "border-ink/[0.08] bg-paper text-muted",
    index: "text-ink/30",
  },
  reflection: {
    Icon: PencilLine,
    visual: <ReflectionVisual />,
    span: "md:col-span-5",
    card: "border-sage-deep/10 bg-[#dde4d5]",
    iconBox: "border-sage-deep/10 bg-paper-bright/55 text-sage-deep",
    title: "text-ink",
    copy: "text-ink/60",
    note: "border-sage-deep/15 bg-paper-bright/40 text-sage-deep",
    index: "text-ink/30",
    visualWrap: "sm:px-2",
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative border-y border-ink/[0.06] bg-[#f1f0e9] py-24 sm:py-32 lg:py-36">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionLabel index="02" label="The toolkit" />
            <h2 className="display-heading mt-7 max-w-[52rem] text-[clamp(2.8rem,6.5vw,5.5rem)] uppercase">
              Everything you need{" "}
              <span className="block">
                to stay <span className="text-sage-deep">intentional.</span>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2 xl:pl-8">
            <p className="text-pretty max-w-[24rem] text-[1rem] leading-[1.8] text-muted lg:ml-auto">
              Seven thoughtful tools, one quiet rhythm. Each part of DeepHour exists to make the
              next focused block easier to begin — and easier to understand.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-12 lg:gap-5">
          {features.map((feature, index) => {
            const meta = featureMeta[feature.key];
            const Icon = meta.Icon;
            const isTimer = feature.key === "timer";

            return (
              <Reveal
                key={feature.key}
                delay={(index % 3) * 0.07}
                className={cn("h-full", meta.span)}
              >
                <article
                  className={cn(
                    "feature-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 sm:rounded-[2rem] sm:p-8",
                    meta.card,
                  )}
                >
                  {isTimer ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-sage/20 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-36 -left-24 size-72 rounded-full bg-[#a8bf9e]/10 blur-3xl"
                      />
                    </>
                  ) : null}

                  <div className="relative flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full border",
                        meta.iconBox,
                      )}
                    >
                      <Icon aria-hidden="true" className="size-[1.05rem]" strokeWidth={1.75} />
                    </span>
                    <span className={cn("font-mono text-[0.64rem] tracking-[0.2em]", meta.index)}>
                      {feature.index}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "relative my-7 flex flex-1 items-center justify-center",
                      meta.visualWrap,
                    )}
                  >
                    <div className="w-full max-w-[29rem]">{meta.visual}</div>
                  </div>

                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <h3
                        className={cn(
                          "text-[1.38rem] font-semibold leading-tight tracking-[-0.038em] sm:text-[1.5rem]",
                          meta.title,
                        )}
                      >
                        {feature.name}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[0.6rem] font-medium tracking-[0.01em]",
                          meta.note,
                        )}
                      >
                        {feature.note}
                      </span>
                    </div>
                    <p className={cn("mt-3 max-w-[34rem] text-[0.94rem] leading-[1.75]", meta.copy)}>
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center font-mono text-[0.56rem] uppercase tracking-[0.18em] text-muted/65 md:text-left">
          Interface cards above are illustrative product previews.
        </p>
      </div>
    </section>
  );
}
