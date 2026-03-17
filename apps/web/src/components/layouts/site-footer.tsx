"use client";

import Link from "next/link";
import { siteGroups } from "@/lib/site-map";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface)]/90 pb-24 md:pb-0">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.1fr_2fr]">
        <div>
          <p className="font-[var(--font-fraunces)] text-2xl text-[var(--foreground)]">Solo Not Alone</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-zinc-600">
            Travel alone. Never lonely. Built as a connected product surface, not a collection of pages.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteGroups.map((group) => (
            <div key={group.id}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-400">{group.label}</p>
              <div className="mt-3 space-y-2">
                {group.routes.map((route) => (
                  <Link key={route.href} href={route.href} className="block text-sm text-zinc-600 transition hover:text-sunrise-500">
                    {route.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
