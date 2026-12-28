"use client";

import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/landing/magnetic";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";

interface AppButtonProps {
  onGetApp: () => void;
  className?: string;
  size?: "sm" | "lg";
  variant?: "primary" | "outline" | "light";
  label?: string;
}

export function AppButton({
  onGetApp,
  className,
  size,
  variant = "primary",
  label = "Get DeepHour",
}: AppButtonProps) {
  const classes = cn(
    "btn group",
    variant === "primary" && "btn-primary",
    variant === "outline" && "btn-outline",
    variant === "light" && "btn-light",
    size === "sm" && "btn-sm",
    size === "lg" && "btn-lg",
  );

  const content = (
    <>
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-6 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45",
          variant === "primary" ? "bg-paper/15" : "bg-ink/8",
        )}
      >
        <ArrowUpRight className="size-3.5" />
      </span>
    </>
  );

  if (siteConfig.downloadUrl) {
    return (
      <Magnetic className={cn("inline-flex", className)}>
        <a
          href={siteConfig.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic className={cn("inline-flex", className)}>
      <button type="button" onClick={onGetApp} className={classes}>
        {content}
      </button>
    </Magnetic>
  );
}
