import Image from "next/image";
import { cn } from "@/lib/cn";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function PhoneFrame({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 72vw, 340px",
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[0.45] w-full bg-[#0d0f0e] p-[clamp(8px,3.2%,12px)] shadow-phone ring-1 ring-white/10",
        className,
      )}
      style={{ borderRadius: "15% / 6.9%" }}
    >
      {/* Hardware controls */}
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-[17%] h-[5%] w-[3px] rounded-l-md bg-[#272b28]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-[25%] h-[8.5%] w-[3px] rounded-l-md bg-[#272b28]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-[35%] h-[8.5%] w-[3px] rounded-l-md bg-[#272b28]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-[28%] h-[12%] w-[3px] rounded-r-md bg-[#272b28]"
      />

      <div
        className="relative h-full w-full overflow-hidden bg-paper"
        style={{ borderRadius: "13.2% / 6.15%" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          quality={92}
          sizes={sizes}
          className={cn("screen-image", imageClassName)}
        />
        {/* Subtle glass sheen keeps the screenshot feeling like a real display */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.02)_20%,transparent_38%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.08]"
          style={{ borderRadius: "13.2% / 6.15%" }}
        />
      </div>
    </div>
  );
}
