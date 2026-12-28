import { cn } from "@/lib/cn";

interface SectionLabelProps {
  index: string;
  label: string;
  dark?: boolean;
  className?: string;
}

export function SectionLabel({ index, label, dark = false, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "eyebrow inline-flex items-center gap-2.5",
        dark ? "text-paper/60" : "text-muted",
        className,
      )}
    >
      <span className={dark ? "text-sage-soft" : "text-forest"}>{index}</span>
      <span aria-hidden="true" className={cn("h-px w-8", dark ? "bg-paper/30" : "bg-ink/25")} />
      <span>{label}</span>
    </p>
  );
}
