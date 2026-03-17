"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { DemoModal } from "@/components/ui/demo-modal";

const filters = ["Friendship Found", "Love Stories", "Solo No More", "Safety Saved", "Dining Connections", "First Trip"];

const storyCards = [
  {
    id: 1,
    type: "Friendship Found",
    destination: "Lisbon",
    quote: "We met for one dinner and planned three countries together.",
    members: ["Emma", "Ravi"]
  },
  {
    id: 2,
    type: "Safety Saved",
    destination: "Bangkok",
    quote: "Safety buddy reminders helped me recover from a missed check-in quickly.",
    members: ["Nina"]
  },
  {
    id: 3,
    type: "Dining Connections",
    destination: "Barcelona",
    quote: "Dinner circles turned strangers into my weekly people.",
    members: ["Alex", "Mina", "Jon"]
  }
];

const impactStats = [
  { title: "47,382 Friendships Formed", detail: "Newest friendship: Lima museum group, formed 12 minutes ago." },
  { title: "12,847 Dining Events Shared", detail: "Photos from this week show 68 cities hosting community tables." },
  { title: "8,342 Safety Buddies Active", detail: "Buddy activity peaks between 7 PM and midnight local time." },
  { title: "189 Countries Connected", detail: "Stories this month span five continents and dozens of local languages." }
];

export default function SuccessStoriesPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedStory, setSelectedStory] = useState<(typeof storyCards)[number] | null>(null);
  const [selectedStat, setSelectedStat] = useState(0);
  const [votes, setVotes] = useState(0);
  const [shareForm, setShareForm] = useState({ title: "", destination: "", summary: "" });
  const [shareDone, setShareDone] = useState(false);

  const visibleStories = useMemo(
    () => storyCards.filter((story) => activeFilter === "All" || story.type === activeFilter),
    [activeFilter]
  );

  function submitStory() {
    if (!shareForm.title || !shareForm.destination || !shareForm.summary) return;
    setShareDone(true);
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border mesh-bg p-8 text-white">
        <h1 className="font-[var(--font-fraunces)] text-5xl">150,000 stories. One common thread.</h1>
        <p className="mt-2 text-white/90">No one travels alone anymore.</p>
        <div className="mt-5 grid grid-cols-8 gap-2">
          {Array.from({ length: 24 }).map((_, index) => (
            <div key={index} className="h-10 rounded-full border border-white/35 bg-white/20" />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Chip active={activeFilter === "All"} onClick={() => setActiveFilter("All")}>
            All
          </Chip>
          {filters.map((item) => (
            <Chip key={item} active={activeFilter === item} onClick={() => setActiveFilter(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {visibleStories.map((story) => (
            <Card key={story.id} className="group">
              <div className="h-36 rounded-2xl border bg-gradient-to-br from-sunrise-300/50 to-tide-300/50" />
              <p className="mt-3 text-xs font-semibold text-sunrise-500">{story.type}</p>
              <p className="mt-1 text-sm text-zinc-500">{story.destination}</p>
              <p className="mt-2 font-[var(--font-fraunces)] text-2xl">{story.quote}</p>
              <p className="mt-2 text-xs text-zinc-500">Members: {story.members.join(", ")}</p>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => setSelectedStory(story)}>Read full story</Button>
                <Button variant="secondary">Connect</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-fraunces)] text-3xl">Story impact</h2>
        <div className="grid gap-3 md:grid-cols-4">
          {impactStats.map((stat, index) => (
            <button
              key={stat.title}
              type="button"
              onClick={() => setSelectedStat(index)}
              className={`rounded-2xl border p-4 text-left ${index === selectedStat ? "border-sunrise-500 bg-sunrise-500/10" : "bg-white"}`}
            >
              <p className="font-[var(--font-fraunces)] text-2xl">{stat.title}</p>
            </button>
          ))}
        </div>
        <Card>
          <p className="text-sm text-zinc-600">{impactStats[selectedStat].detail}</p>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Share your story</h2>
          <p className="text-sm text-zinc-600">Inspire the next solo traveler.</p>
          <input
            placeholder="Story title"
            value={shareForm.title}
            onChange={(event) => setShareForm((prev) => ({ ...prev, title: event.target.value }))}
            className="w-full rounded-xl border px-3 py-2"
          />
          <input
            placeholder="Destination"
            value={shareForm.destination}
            onChange={(event) => setShareForm((prev) => ({ ...prev, destination: event.target.value }))}
            className="w-full rounded-xl border px-3 py-2"
          />
          <textarea
            placeholder="What changed for you?"
            value={shareForm.summary}
            onChange={(event) => setShareForm((prev) => ({ ...prev, summary: event.target.value }))}
            className="h-24 w-full rounded-xl border px-3 py-2"
          />
          <Button onClick={submitStory}>Submit story</Button>
          {shareDone ? <p className="text-sm text-zinc-600">Preview ready. Your story is queued for review.</p> : null}
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Monthly spotlight</h2>
          <p className="text-sm text-zinc-600">Story of the month: “My first solo birthday abroad.”</p>
          <Button onClick={() => setVotes((prev) => prev + 1)}>Vote for this story ({votes})</Button>
          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">Previous winners gallery available.</div>
        </Card>
      </section>

      <DemoModal open={Boolean(selectedStory)} title={selectedStory?.quote ?? ""} onClose={() => setSelectedStory(null)}>
        <div className="space-y-4">
          <div className="h-44 rounded-2xl border bg-gradient-to-br from-sunrise-300/50 to-tide-300/50" />
          <p className="text-sm text-zinc-600">
            Immersive story view includes journey map, timeline, voice notes, and connection web.
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {selectedStory?.members.map((member) => (
              <button key={member} type="button" className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
                {member}&apos;s story
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button>Ask them anything</Button>
            <Button variant="secondary">See similar stories</Button>
          </div>
        </div>
      </DemoModal>
    </div>
  );
}
