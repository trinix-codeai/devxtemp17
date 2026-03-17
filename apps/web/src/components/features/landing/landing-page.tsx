"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RouteCard } from "@/components/layouts/route-card";
import { SectionHeader } from "@/components/layouts/section-header";
import { SiteFooter } from "@/components/layouts/site-footer";
import { siteGroups } from "@/lib/site-map";
import { cn } from "@/lib/utils";

const lenses = [
  {
    id: "discover",
    label: "Discover",
    headline: "See where community is already alive before you ever land.",
    body:
      "Destination density, dining circles, traveler overlap, and local advice all surface in one discovery layer."
  },
  {
    id: "connect",
    label: "Connect",
    headline: "Move from interest to conversation without awkward cold starts.",
    body:
      "Shared context cards, message prompts, trip overlap, and community signals make first contact feel natural."
  },
  {
    id: "trust",
    label: "Trust",
    headline: "Safety is woven into the product instead of hidden behind settings.",
    body:
      "Check-ins, buddy flows, escalation paths, and support presence stay visible and calm throughout the journey."
  },
  {
    id: "belong",
    label: "Belong",
    headline: "Profiles, stories, and rituals turn the platform into a social home.",
    body:
      "The product keeps identity, memory, and belonging connected rather than splitting them across generic app screens."
  }
] as const;

const liveSignals = [
  "Barcelona has 47 solo travelers active right now",
  "A dinner circle in Bangkok filled 3 seats in 6 minutes",
  "12 safety check-ins completed in the last minute",
  "Lisbon overlap engine found 6 new match windows this hour",
  "A first-time traveler just posted in the welcome thread"
];

const socialProof = [
  {
    stat: "150K+",
    label: "members chose community over isolation"
  },
  {
    stat: "500K+",
    label: "connections initiated through shared travel context"
  },
  {
    stat: "50K+",
    label: "meals became the first ritual of belonging"
  },
  {
    stat: "72",
    label: "countries currently show active platform communities"
  }
];

const showcaseCards = [
  {
    eyebrow: "Destination intelligence",
    title: "Community density, events, and trust cues in one explorer",
    body:
      "Users should not have to bounce between destinations, social proof, and safety signals. The product keeps them in one view."
  },
  {
    eyebrow: "Warm messaging",
    title: "Conversations that start with context, not guesswork",
    body:
      "Trips, overlap, dining interest, and shared rituals frame the conversation before the first message is sent."
  },
  {
    eyebrow: "Safety UX",
    title: "Protective by design without feeling heavy-handed",
    body:
      "The best safety system makes people feel calmer and freer, not more anxious. The interface reflects that."
  }
];

const memberStories = [
  {
    quote: "The first dinner didn’t feel like a meetup. It felt like relief.",
    author: "Emma",
    context: "Met her first two travel friends in Lisbon"
  },
  {
    quote: "The safety buddy flow made my family relax enough to support the trip.",
    author: "Ravi",
    context: "Used check-ins on a solo Bangkok itinerary"
  },
  {
    quote: "It’s the first travel product that understands loneliness without being sentimental.",
    author: "Nina",
    context: "Found her weekly circle through Barcelona community feed"
  }
];

export function LandingPage() {
  const [activeLens, setActiveLens] = useState<(typeof lenses)[number]>(lenses[0]);
  const [storyIndex, setStoryIndex] = useState(0);
  const [signalIndex, setSignalIndex] = useState(0);

  useEffect(() => {
    const storyTimer = window.setInterval(() => {
      setStoryIndex((current) => (current + 1) % memberStories.length);
    }, 4200);

    const signalTimer = window.setInterval(() => {
      setSignalIndex((current) => (current + 1) % liveSignals.length);
    }, 2200);

    return () => {
      window.clearInterval(storyTimer);
      window.clearInterval(signalTimer);
    };
  }, []);

  return (
    <main className="overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[5%] top-10 h-80 w-80 rounded-full bg-sunrise-500/12 blur-3xl" />
        <div className="absolute right-[3%] top-16 h-96 w-96 rounded-full bg-tide-400/10 blur-3xl" />
        <div className="absolute left-1/3 top-[42%] h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />
      </div>

      <PublicHeader />

      <section className="px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16">
        <div className="mx-auto grid w-full max-w-7xl gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-tide-400">
              Industry-grade community travel platform
            </p>
            <h1 className="mt-4 max-w-5xl font-[var(--font-fraunces)] text-5xl leading-[0.95] tracking-[-0.03em] text-[var(--foreground)] md:text-7xl xl:text-[5.5rem]">
              A solo travel website should feel like stepping into a living community, not opening a brochure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Solo Not Alone is positioned as one integrated experience where destination discovery, social belonging,
              trust, messaging, dining, and identity reinforce each other at every touchpoint.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/community-hub">
                <Button>Open the Full Experience</Button>
              </Link>
              <Link href="/destination-explorer">
                <Button variant="secondary">Start with Destinations</Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-3 md:grid-cols-4">
              {socialProof.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Card className="h-full rounded-[30px] border-white/35 bg-white/82 p-4">
                    <p className="font-[var(--font-fraunces)] text-3xl sun-counter">{item.stat}</p>
                    <p className="mt-2 text-xs leading-5 text-zinc-600">{item.label}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="relative overflow-hidden rounded-[36px] border-white/35 bg-[linear-gradient(155deg,rgba(255,255,255,0.92),rgba(255,247,239,0.94))] p-6 shadow-[0_30px_60px_-28px_rgba(37,20,8,0.36)]">
              <div className="absolute right-5 top-5 flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-sunrise-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-tide-400/70" />
              </div>

              <div className="rounded-[28px] border border-[var(--border)] bg-white/90 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sunrise-500">Live community pulse</p>
                <motion.p
                  key={liveSignals[signalIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 font-[var(--font-fraunces)] text-3xl leading-tight text-[var(--foreground)]"
                >
                  {liveSignals[signalIndex]}
                </motion.p>
                <div className="mt-5 grid gap-2">
                  {liveSignals.map((signal, index) => (
                    <div
                      key={signal}
                      className={`rounded-2xl border px-4 py-3 text-sm transition ${index === signalIndex
                        ? "border-sunrise-500/45 bg-sunrise-500/8 text-[var(--foreground)]"
                        : "border-[var(--border)] bg-white text-zinc-600"
                        }`}
                    >
                      {signal}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <Card className="rounded-[28px] border-none bg-[linear-gradient(145deg,rgba(255,127,74,0.95),rgba(245,147,101,0.88))] p-5 text-white shadow-[0_25px_45px_-20px_rgba(255,127,74,0.55)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">System behavior</p>
                  <p className="mt-3 font-[var(--font-fraunces)] text-3xl leading-tight">
                    Discovery hands off directly into social action.
                  </p>
                </Card>
                <Card className="rounded-[28px] border-none bg-[linear-gradient(145deg,rgba(74,158,255,0.95),rgba(78,123,223,0.9))] p-5 text-white shadow-[0_25px_45px_-20px_rgba(74,158,255,0.48)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">Trust behavior</p>
                  <p className="mt-3 font-[var(--font-fraunces)] text-3xl leading-tight">
                    Safety is visible before it is ever needed.
                  </p>
                </Card>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-8 xl:grid-cols-[0.94fr_1.06fr]">
          <SectionHeader
            eyebrow="Product lens"
            title="Show the platform through the member journey, not a pile of features"
            description="This is where the website becomes more integrated. Instead of random sections, the user can switch lenses and understand how the product behaves across discovery, connection, safety, and belonging."
          />

          <Card className="rounded-[34px] border-white/35 bg-white/82 p-6 shadow-[0_24px_50px_-28px_rgba(44,26,10,0.34)]">
            <div className="flex flex-wrap gap-2">
              {lenses.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(lens)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeLens.id === lens.id
                    ? "bg-sunrise-500 text-white shadow-[0_12px_20px_-10px_rgba(255,127,74,0.7)]"
                    : "border border-[var(--border)] bg-white text-zinc-600 hover:border-sunrise-500/50 hover:text-sunrise-500"
                    }`}
                >
                  {lens.label}
                </button>
              ))}
            </div>

            <motion.div
              key={activeLens.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 grid gap-4 md:grid-cols-[1.1fr_0.9fr]"
            >
              <div>
                <p className="font-[var(--font-fraunces)] text-4xl leading-tight text-[var(--foreground)]">
                  {activeLens.headline}
                </p>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{activeLens.body}</p>
              </div>

              <div className="rounded-[28px] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(251,244,237,0.92))] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-400">Interface snapshot</p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-zinc-700">
                    Active route group aligned with this lens
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-zinc-700">
                    Context cards remain visible while user acts
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3 text-sm text-zinc-700">
                    Calls to action always bridge into the next step
                  </div>
                </div>
              </div>
            </motion.div>
          </Card>
        </div>
      </section>

      <section className="px-6 py-24 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <SectionHeader
            eyebrow="Integrated corridors"
            title="Each route is part of a curated product corridor"
            description="The website should teach the whole platform as users browse it. These grouped corridors make the structure feel premium, intentional, and easier to navigate."
          />

          <div className="mt-16 space-y-32">
            {siteGroups.map((group, groupIndex) => (
              <section
                key={group.id}
                className={cn(
                  "relative -mx-6 grid gap-10 px-6 py-20 xl:grid-cols-[0.95fr_1.35fr] xl:items-start md:-mx-8 md:px-8",
                  groupIndex % 2 === 1 ? "bg-white/40" : ""
                )}
              >
                {groupIndex % 2 === 1 && (
                  <div className="pointer-events-none absolute inset-0 -z-10 border-y border-white/40 backdrop-blur-[2px]" />
                )}
                <Card className="rounded-[34px] border-white/35 bg-white/82 p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-400">{group.eyebrow}</p>
                  <p className="mt-3 font-[var(--font-fraunces)] text-4xl leading-tight text-[var(--foreground)]">
                    {group.label}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{group.description}</p>
                </Card>

                <div className="grid gap-4 lg:grid-cols-3">
                  {group.routes.map((route, routeIndex) => (
                    <motion.div
                      key={route.href}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: groupIndex * 0.05 + routeIndex * 0.07 }}
                    >
                      <RouteCard
                        route={route}
                        accent={routeIndex === 1 ? "tide" : routeIndex === 2 ? "sand" : "sunrise"}
                      />
                    </motion.div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <SectionHeader
            eyebrow="Experience direction"
            title="Sharper components, richer states, stronger storytelling"
            description="This design pass raises the bar by tightening every element: content hierarchy, CTA logic, card depth, motion rhythm, and route continuity."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="grid gap-6 md:grid-cols-3">
              {showcaseCards.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Card className="h-full rounded-[30px] bg-white/86 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sunrise-500">{item.eyebrow}</p>
                    <p className="mt-3 font-[var(--font-fraunces)] text-3xl leading-tight">{item.title}</p>
                    <p className="mt-4 text-sm leading-7 text-zinc-600">{item.body}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="rounded-[34px] border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(250,243,236,0.92))] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide-400">Member voice</p>
              <motion.div key={storyIndex} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <p className="mt-4 font-[var(--font-fraunces)] text-4xl leading-tight text-[var(--foreground)]">
                  “{memberStories[storyIndex].quote}”
                </p>
                <p className="mt-5 text-sm font-semibold text-sunrise-500">{memberStories[storyIndex].author}</p>
                <p className="mt-1 text-sm text-zinc-600">{memberStories[storyIndex].context}</p>
              </motion.div>

              <div className="mt-6 flex gap-2">
                {memberStories.map((story, index) => (
                  <button
                    key={story.author}
                    type="button"
                    onClick={() => setStoryIndex(index)}
                    className={`h-2.5 rounded-full transition ${index === storyIndex ? "w-10 bg-sunrise-500" : "w-2.5 bg-zinc-300"
                      }`}
                  />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 pt-12 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[40px] border border-[var(--border)] bg-[linear-gradient(145deg,rgba(29,23,19,0.97),rgba(67,43,28,0.94))] px-8 py-12 text-white shadow-[0_40px_90px_-34px_rgba(20,10,6,0.7)]">
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <SectionHeader
              eyebrow="Final call"
              title="This should feel like the front door to a movement, not a template website."
              description="The right website for this product is integrated, interactive, and emotionally legible. That means stronger content flow, higher-end components, and routes that reinforce each other."
              tone="inverse"
            />

            <div className="flex flex-wrap gap-3 xl:justify-end">
              <Link href="/community-hub">
                <Button>Enter the Community Hub</Button>
              </Link>
              <Link href="/onboarding">
                <Button variant="secondary" className="border-white/35 bg-white/5 text-white hover:bg-white/10">
                  Experience Onboarding
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <div>
          <p className="font-[var(--font-fraunces)] text-2xl text-[var(--foreground)]">Solo Not Alone</p>
          <p className="text-sm text-zinc-600">Travel alone. Never lonely.</p>
        </div>

        <nav className="hidden items-center gap-2 xl:flex">
          {siteGroups.map((group) => (
            <Link
              key={group.id}
              href={group.routes[0]?.href ?? "/"}
              className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-200/40 hover:text-[var(--foreground)]"
            >
              {group.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full border px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-sunrise-500 hover:text-sunrise-500 md:inline-flex"
          >
            Sign In
          </Link>
          <Link
            href="/community-hub"
            className="rounded-full bg-sunrise-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(255,127,74,0.8)]"
          >
            Enter Experience
          </Link>
        </div>
      </div>
    </header>
  );
}
