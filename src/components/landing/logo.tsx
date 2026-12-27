import Image from "next/image";
import { cn } from "@/lib/cn";

interface LogoProps {
  inverted?: boolean;
  className?: string;
  markSize?: number;
}

export function Logo({ inverted = false, className, markSize = 42 }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/brand/deephour-mark.png"
        alt=""
        width={markSize}
        height={markSize}
        priority
        className="h-auto w-auto shrink-0 drop-shadow-[0_6px_12px_rgba(63,107,82,0.16)]"
        style={{ width: markSize, height: markSize }}
      />
      <span
        className={cn(
          "text-[1.34rem] font-semibold leading-none tracking-[-0.045em]",
          inverted ? "text-paper" : "text-ink",
        )}
      >
        DeepHour
      </span>
    </span>
  );
}
