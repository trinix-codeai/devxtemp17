"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { DemoModal } from "@/components/ui/demo-modal";

const upcomingTrips = [
  { destination: "Bali", dates: "Jun 12 - Jun 26", looking: true },
  { destination: "Lisbon", dates: "Jul 03 - Jul 11", looking: true }
];

const pastTrips = [
  { id: 1, name: "Barcelona", memory: "Met my first dinner circle friends by the beach." },
  { id: 2, name: "Tokyo", memory: "Joined a sunrise market walk and stayed in touch ever since." },
  { id: 3, name: "Mexico City", memory: "Hosted my first community meal with 6 solo travelers." }
];

const reviews = [
  { from: "Mina", rating: 5, text: "Warm, reliable, and a thoughtful travel buddy." },
  { from: "Alex", rating: 5, text: "Great planner and easy to coordinate with." },
  { from: "Ravi", rating: 4, text: "Always checked in and made everyone comfortable." }
];

const activity = [
  "Accepted connection with Mina",
  "Attended dinner event: Riverside Table",
  "Published story: My first solo birthday abroad",
  "Completed 3 safety check-ins this week"
];

const stats = [
  { title: "Countries visited", value: 19, detail: "Interactive map with last 10 destinations." },
  { title: "Connections made", value: 42, detail: "View your connection network graph and recent adds." },
  { title: "Meals shared", value: 28, detail: "Dining history with photos and hosts." },
  { title: "Safety buddy streak", value: 67, detail: "67 uninterrupted check-ins completed." }
];

export default function ProfilePage() {
  const [lookingForCompany, setLookingForCompany] = useState<Record<string, boolean>>({
    Bali: true,
    Lisbon: true
  });
  const [selectedStat, setSelectedStat] = useState<(typeof stats)[number] | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<(typeof pastTrips)[number] | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border bg-white">
        <div className="h-48 rounded-t-3xl bg-gradient-to-r from-sunrise-500/70 to-tide-400/70" />
        <div className="relative px-6 pb-6">
          <div className="-mt-12 h-24 w-24 rounded-full border-4 border-white bg-gradient-to-br from-sunrise-400 to-tide-400" />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-fraunces)] text-4xl">Sarah Kim · 30 · New York</h1>
              <p className="text-sm text-zinc-600">Verified · Member since 2023 · 19 trips with Solo Not Alone</p>
            </div>
            <div className="flex gap-2">
              <Button>Connect</Button>
              <Button variant="secondary">Message</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <button
            key={stat.title}
            type="button"
            onClick={() => setSelectedStat(stat)}
            className="rounded-2xl border bg-white p-4 text-left"
          >
            <p className="text-sm text-zinc-500">{stat.title}</p>
            <p className="mt-2 font-[var(--font-fraunces)] text-3xl">{stat.value}</p>
          </button>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">About</h2>
          <p className="font-[var(--font-caveat)] text-3xl text-zinc-700">
            Looking for someone to share meals, museum afternoons, and slow city walks.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Slow travel", "Foodie", "Culture", "Photography"].map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </div>
          <p className="text-sm text-zinc-600">Languages: English, Korean, Spanish</p>
          <p className="text-sm text-zinc-600">Ideal companion: curious, respectful, and flexible.</p>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Activity timeline</h2>
          <div className="space-y-2">
            {activity.map((item) => (
              <div key={item} className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Upcoming trips</h2>
          {upcomingTrips.map((trip) => (
            <div key={trip.destination} className="rounded-2xl border p-4">
              <p className="font-semibold">{trip.destination}</p>
              <p className="text-sm text-zinc-600">{trip.dates}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLookingForCompany((prev) => ({ ...prev, [trip.destination]: !prev[trip.destination] }))}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    lookingForCompany[trip.destination] ? "border-sunrise-500 bg-sunrise-500 text-white" : ""
                  }`}
                >
                  {lookingForCompany[trip.destination] ? "Looking for company" : "Private"}
                </button>
                <Button variant="secondary">Trip details</Button>
                <Button>Connect</Button>
              </div>
            </div>
          ))}
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Reviews received</h2>
          <div className="rounded-2xl border bg-zinc-50 p-4">
            <p className="font-semibold">{reviews[reviewIndex].from}</p>
            <p className="text-sm text-zinc-500">{"★".repeat(reviews[reviewIndex].rating)}</p>
            <p className="mt-2 text-sm text-zinc-700">{reviews[reviewIndex].text}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}>
              Prev
            </Button>
            <Button variant="secondary" onClick={() => setReviewIndex((prev) => (prev + 1) % reviews.length)}>
              Next
            </Button>
          </div>
        </Card>
      </section>

      <section>
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Past trips gallery</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {pastTrips.map((trip) => (
              <button
                key={trip.id}
                type="button"
                onClick={() => setSelectedMemory(trip)}
                className="rounded-2xl border bg-gradient-to-br from-sunrise-300/40 to-tide-300/40 p-4 text-left"
              >
                <p className="font-semibold">{trip.name}</p>
                <p className="mt-2 text-xs text-zinc-600">Tap to view memories</p>
              </button>
            ))}
          </div>
        </Card>
      </section>

      <DemoModal open={Boolean(selectedStat)} title={selectedStat?.title ?? ""} onClose={() => setSelectedStat(null)}>
        <p className="text-sm text-zinc-600">{selectedStat?.detail}</p>
      </DemoModal>

      <DemoModal open={Boolean(selectedMemory)} title={selectedMemory?.name ?? ""} onClose={() => setSelectedMemory(null)}>
        <p className="text-sm text-zinc-600">{selectedMemory?.memory}</p>
      </DemoModal>
    </div>
  );
}
