"use client";

import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";

interface AppButtonProps {
  onGetApp: () => void;
  className?: string;
  size?: "sm" | "lg";
  variant?: "primary" | "outline";
  label?: string;
}

export function AppButton({
  onGetApp,
  className,
  size,
  variant = "primary",
  label = "Get the App",
}: AppButtonProps) {
  const classes = cn(
    "btn group",
    variant === "primary" ? "btn-primary" : "btn-outline",
    size === "sm" && "btn-sm",
    size === "lg" && "btn-lg",
    className,
  );

  const content = (
    <>
      {label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );

  if (siteConfig.downloadUrl) {
    return (
      <a
        href={siteConfig.downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onGetApp} className={classes}>
      {content}
    </button>
  );
}
