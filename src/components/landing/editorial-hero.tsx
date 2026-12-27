"use client";

import { ArrowDownRight } from "lucide-react";
import { AppButton } from "@/components/landing/app-button";
import { WeeklyFocusChart } from "@/components/landing/weekly-focus-chart";

export function EditorialHero({ onGetApp }: { onGetApp: () => void }) {
  return (
    <section id="top" className="border-b border-line">
      <div className="container-page grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5">
          <WeeklyFocusChart />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7">
          <p className="eyebrow">Android app · Local-first</p>

          <h1 className="mt-6 font-serif text-[clamp(2.6rem,6.4vw,4.9rem)] leading-[1.02] text-ink">
            Make time for what <span className="text-forest">matters</span>.
          </h1>

          <p className="mt-7 max-w-[30rem] text-[1.02rem] leading-8 text-muted">
            DeepHour helps you organize tasks and build better focus habits.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <AppButton onGetApp={onGetApp} />
            <a href="#features" className="text-link">
              Learn More
              <ArrowDownRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
