import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  tone?: "default" | "inverse";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  tone = "default"
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.24em]",
          tone === "inverse" ? "text-white/70" : "text-tide-400"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-[var(--font-fraunces)] text-4xl leading-[1.02] tracking-[-0.02em] md:text-5xl",
          tone === "inverse" ? "text-white" : "text-[var(--foreground)]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-7 md:text-lg", tone === "inverse" ? "text-white/82" : "text-zinc-600")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
