"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { DemoModal } from "@/components/ui/demo-modal";

const categories = [
  "First Time Solo",
  "Safety Wisdom",
  "Food Journeys",
  "Connection Stories",
  "Destination Guides",
  "Member Spotlight"
];

const stories = [
  {
    id: 1,
    title: "How a shared ramen table changed my entire trip",
    category: "Food Journeys",
    excerpt: "I thought I needed an itinerary. I really needed people.",
    author: "Mina",
    readTime: "6 min",
    date: "Mar 2026"
  },
  {
    id: 2,
    title: "My first solo week: 5 safety rituals that gave me freedom",
    category: "Safety Wisdom",
    excerpt: "Safety got easier when I made it small and repeatable.",
    author: "Ravi",
    readTime: "8 min",
    date: "Feb 2026"
  },
  {
    id: 3,
    title: "Three strangers, one sunrise, and a friendship group chat",
    category: "Connection Stories",
    excerpt: "It started with a coffee invite and a little bravery.",
    author: "Emma",
    readTime: "5 min",
    date: "Jan 2026"
  }
];

const reactions = ["Inspired", "Saved for later", "Been there", "Want to go", "Helpful"];

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const [selectedStory, setSelectedStory] = useState<(typeof stories)[number] | null>(null);
  const [savedStories, setSavedStories] = useState<number[]>([]);
  const [reactionCount, setReactionCount] = useState<Record<string, number>>({});
  const [newsletterPrefs, setNewsletterPrefs] = useState<string[]>([]);
  const [newsletterFreq, setNewsletterFreq] = useState("Weekly");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const filteredStories = useMemo(
    () => stories.filter((story) => category === "All" || story.category === category),
    [category]
  );

  function toggleSaved(id: number) {
    setSavedStories((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function togglePreference(preference: string) {
    setNewsletterPrefs((prev) =>
      prev.includes(preference) ? prev.filter((item) => item !== preference) : [...prev, preference]
    );
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border p-8">
        <div className="absolute inset-0 mesh-bg" />
        <div className="relative z-10 text-white">
          <p className="text-xs uppercase tracking-wide text-white/80">Featured story</p>
          <h1 className="mt-2 max-w-3xl font-[var(--font-fraunces)] text-5xl">
            I booked a solo trip for healing. I found a table that felt like home.
          </h1>
          <p className="mt-3 text-sm text-white/90">By Nora · 9 min read · Member Spotlight</p>
          <div className="mt-5 flex gap-2">
            <Button onClick={() => setSelectedStory(stories[0])}>Read full story</Button>
            <Button variant="secondary">Save</Button>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Chip active={category === "All"} onClick={() => setCategory("All")}>
            All
          </Chip>
          {categories.map((item) => (
            <Chip key={item} active={category === item} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {filteredStories.map((story) => (
            <Card key={story.id} className="group flex flex-col">
              <div className="h-36 rounded-2xl border bg-gradient-to-br from-sunrise-300/50 to-tide-300/50" />
              <p className="mt-3 text-xs font-semibold text-sunrise-500">{story.category}</p>
              <h2 className="mt-1 font-[var(--font-fraunces)] text-2xl">{story.title}</h2>
              <p className="mt-2 text-sm text-zinc-600">{story.excerpt}</p>
              <p className="mt-3 text-xs text-zinc-500">
                {story.author} · {story.readTime} · {story.date}
              </p>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => setSelectedStory(story)}>Open</Button>
                <Button variant="secondary" onClick={() => toggleSaved(story.id)}>
                  {savedStories.includes(story.id) ? "Saved" : "Save"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Reading list</h2>
          {savedStories.length === 0 ? (
            <p className="text-sm text-zinc-600">No saved stories yet. Tap Save on any card to build your library.</p>
          ) : (
            <div className="space-y-2">
              {stories
                .filter((story) => savedStories.includes(story.id))
                .map((story) => (
                  <div key={story.id} className="rounded-2xl border p-3 text-sm">
                    {story.title}
                  </div>
                ))}
            </div>
          )}
          <Button variant="secondary">Continue reading</Button>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Newsletter signup</h2>
          <p className="text-sm text-zinc-600">Choose story types and frequency.</p>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 4).map((item) => (
              <Chip key={item} active={newsletterPrefs.includes(item)} onClick={() => togglePreference(item)}>
                {item}
              </Chip>
            ))}
          </div>
          <select
            value={newsletterFreq}
            onChange={(event) => setNewsletterFreq(event.target.value)}
            className="w-full rounded-xl border px-3 py-2 text-sm"
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Bi-weekly</option>
            <option>Monthly</option>
          </select>
          <Button onClick={() => setNewsletterDone(true)}>Subscribe</Button>
          {newsletterDone ? (
            <div className="rounded-xl border bg-zinc-50 p-3 text-sm text-zinc-600">You&apos;re in. Preview issue arrives tomorrow.</div>
          ) : null}
        </Card>
      </section>

      <DemoModal open={Boolean(selectedStory)} title={selectedStory?.title ?? ""} onClose={() => setSelectedStory(null)}>
        <div className="space-y-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
            <div className="h-full w-2/5 bg-sunrise-500" />
          </div>
          <p className="text-sm text-zinc-600">
            {selectedStory?.excerpt} This immersive view includes expandable photos, inline video, and contextual planning CTAs.
          </p>
          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
            Community tip: Save neighborhoods by walkability, not just landmarks.
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Card className="p-3">
              <p className="text-xs font-semibold text-zinc-500">Author spotlight</p>
              <p className="mt-1 font-semibold">{selectedStory?.author}</p>
              <p className="text-xs text-zinc-500">24 stories published</p>
              <Button className="mt-2">Follow</Button>
            </Card>
            <Card className="p-3">
              <p className="text-xs font-semibold text-zinc-500">Related stories</p>
              <p className="mt-1 text-sm text-zinc-600">Planning similar trip? Open destination guide pack.</p>
            </Card>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Reactions</p>
            <div className="flex flex-wrap gap-2">
              {reactions.map((reaction) => (
                <Chip
                  key={reaction}
                  onClick={() =>
                    setReactionCount((prev) => ({
                      ...prev,
                      [reaction]: (prev[reaction] ?? 0) + 1
                    }))
                  }
                >
                  {reaction} {reactionCount[reaction] ?? 0}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </DemoModal>
    </div>
  );
}
