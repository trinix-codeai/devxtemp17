import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SiteRoute } from "@/lib/site-map";

type RouteCardProps = {
  route: SiteRoute;
  accent?: "sunrise" | "tide" | "sand";
  className?: string;
};

const accentStyles = {
  sunrise: "from-sunrise-500/25 via-white to-transparent",
  tide: "from-tide-400/20 via-white to-transparent",
  sand: "from-amber-300/25 via-white to-transparent"
} as const;

export function RouteCard({ route, accent = "sunrise", className }: RouteCardProps) {
  return (
    <Link
      href={route.href}
      className={cn(
        "group relative flex min-h-[220px] flex-col overflow-hidden rounded-[30px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-sunrise-500/50 hover:shadow-[0_45px_100px_-30px_rgba(44,24,10,0.4)]",
        className
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br transition-opacity duration-500 group-hover:opacity-100",
          accentStyles[accent],
          "opacity-60"
        )}
      />
      <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-white/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-bold tracking-tight text-sunrise-500">{route.label}</p>
          <span className="rounded-full border border-white/60 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 shadow-sm">
            Route
          </span>
        </div>

        <p className="mt-4 grow text-sm leading-relaxed text-zinc-600/90">{route.blurb}</p>

        <div className="mt-8 flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
          <span className="group-hover:text-sunrise-600">Open experience</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-sunrise-500 group-hover:text-sunrise-500">
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
