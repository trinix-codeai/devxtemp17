"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { siteGroups, getAdjacentRoutes } from "@/lib/site-map";
import { SiteFooter } from "@/components/layouts/site-footer";

const mobileNav = ["/community-hub", "/destination-explorer", "/messages", "/safety-center", "/profile"];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activeGroup = siteGroups.find((group) => group.routes.some((route) => route.href === pathname)) ?? siteGroups[0];
  const adjacentRoutes = getAdjacentRoutes(pathname);
  const flatRoutes = siteGroups.flatMap((group) => group.routes);

  return (
    <div className="min-h-screen overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[8%] top-24 h-56 w-56 rounded-full bg-sunrise-500/12 blur-3xl" />
        <div className="absolute right-[10%] top-16 h-72 w-72 rounded-full bg-tide-400/10 blur-3xl" />
        <div className="absolute bottom-12 left-1/3 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <div className="flex min-w-0 items-center gap-4">
            <Link href="/" className="shrink-0 font-[var(--font-fraunces)] text-2xl text-[var(--foreground)]">
              Solo Not Alone
            </Link>
            <div className="hidden min-w-0 md:block">
              <p className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-tide-400">
                {activeGroup.eyebrow}
              </p>
              <p className="truncate text-sm text-zinc-600">{activeGroup.description}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {siteGroups.map((group) => (
              <Link
                key={group.id}
                href={group.routes[0]?.href ?? "/"}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-200/40 hover:text-[var(--foreground)]",
                  activeGroup.id === group.id && "bg-[var(--foreground)] text-white hover:bg-[var(--foreground)] hover:text-white"
                )}
              >
                {group.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/messages"
            className="rounded-full bg-sunrise-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_25px_-10px_rgba(255,127,74,0.7)]"
          >
            Open Community
          </Link>
        </div>

        <div className="border-t border-[var(--border)]/70 bg-white/45">
          <div className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-6 py-3">
            {flatRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 transition hover:bg-zinc-200/50 hover:text-[var(--foreground)]",
                  pathname === route.href && "bg-sunrise-500 text-white hover:bg-sunrise-500 hover:text-white"
                )}
              >
                {route.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-6 pb-32 pt-8 md:pb-12">
        <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/80 px-5 py-4 shadow-[0_14px_35px_-22px_rgba(42,23,10,0.35)] backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-400">Current thread</p>
            <p className="mt-1 font-[var(--font-fraunces)] text-2xl text-[var(--foreground)]">{activeGroup.label}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {adjacentRoutes.previous ? (
              <Link href={adjacentRoutes.previous.href} className="rounded-full border px-4 py-2 text-sm text-zinc-600 transition hover:border-sunrise-500 hover:text-sunrise-500">
                ← {adjacentRoutes.previous.label}
              </Link>
            ) : null}
            {adjacentRoutes.next ? (
              <Link href={adjacentRoutes.next.href} className="rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-sunrise-500">
                Next: {adjacentRoutes.next.label}
              </Link>
            ) : null}
          </div>
        </div>

        {children}
      </div>

      <SiteFooter />

      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border)] bg-[var(--background)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <div className="grid grid-cols-5">
          {mobileNav.map((href) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "px-2 py-3 text-center text-[11px] font-semibold text-zinc-600",
                pathname === href && "text-sunrise-500"
              )}
            >
              {siteGroups
                .flatMap((group) => group.routes)
                .find((route) => route.href === href)
                ?.label.split(" ")[0] ?? "Go"}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
