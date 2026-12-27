import { cn } from "@/lib/cn";

interface SectionLabelProps {
  index: string;
  label: string;
  dark?: boolean;
  className?: string;
}

export function SectionLabel({ index, label, dark = false, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "eyebrow flex-wrap",
        dark ? "text-paper/55" : "text-muted",
        className,
      )}
    >
      <span className={dark ? "text-sage-soft" : "text-sage-deep"}>{index}</span>
      <span
        aria-hidden="true"
        className={cn("h-px w-8", dark ? "bg-paper/25" : "bg-ink/20")}
      />
      <span>{label}</span>
    </div>
  );
}
