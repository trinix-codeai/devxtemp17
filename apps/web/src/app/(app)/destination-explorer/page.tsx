"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";

const destinations = [
  { name: "Bali", travelers: 47, events: 12, safety: 92, bestMonths: "May-Sep" },
  { name: "Barcelona", travelers: 38, events: 9, safety: 88, bestMonths: "Apr-Jun" },
  { name: "Bangkok", travelers: 52, events: 15, safety: 86, bestMonths: "Nov-Feb" },
  { name: "Lisbon", travelers: 31, events: 7, safety: 91, bestMonths: "Mar-May" }
];

const layerOptions = ["Traveler heat", "Event pins", "Safety layer", "Photo hotspots"];

const tips = [
  { id: 1, tag: "transport", text: "Use the local transit pass for fast coastal day trips.", votes: 18 },
  { id: 2, tag: "food", text: "Book dinner circles at least 24h in advance on weekends.", votes: 26 },
  { id: 3, tag: "safety", text: "Share your arrival ETA in-app for automatic buddy reminders.", votes: 15 },
  { id: 4, tag: "photo", text: "Golden hour at hill viewpoints gets crowded after 6 PM.", votes: 9 }
];

const events = [
  { title: "Sunset Tapas Walk", time: "in 6h", attendees: 5, spots: 2 },
  { title: "Brunch & Museum Duo", time: "tomorrow", attendees: 3, spots: 4 },
  { title: "Street Food Sprint", time: "in 2 days", attendees: 6, spots: 1 }
];

const spotlight = [
  { name: "Mina", score: 92, interests: ["food", "culture"] },
  { name: "Alex", score: 89, interests: ["hiking", "coffee"] },
  { name: "Lia", score: 86, interests: ["photography", "local markets"] }
];

export default function DestinationExplorerPage() {
  const [search, setSearch] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(destinations[1]);
  const [saved, setSaved] = useState(false);
  const [activeStat, setActiveStat] = useState("best");
  const [activeLayers, setActiveLayers] = useState<string[]>(["Traveler heat", "Event pins"]);
  const [tipFilter, setTipFilter] = useState("all");
  const [upvotes, setUpvotes] = useState<Record<number, number>>({});
  const [plannerItems, setPlannerItems] = useState(["Book tapas circle", "Reserve museum ticket", "Add safety check-in"]);

  const destinationResults = useMemo(
    () => destinations.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const filteredTips = useMemo(
    () => tips.filter((item) => tipFilter === "all" || item.tag === tipFilter),
    [tipFilter]
  );

  function toggleLayer(layer: string) {
    setActiveLayers((prev) => (prev.includes(layer) ? prev.filter((value) => value !== layer) : [...prev, layer]));
  }

  function moveItem(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= plannerItems.length) return;
    const clone = [...plannerItems];
    const [item] = clone.splice(index, 1);
    clone.splice(nextIndex, 0, item);
    setPlannerItems(clone);
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border mesh-bg p-8 text-white">
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h1 className="font-[var(--font-fraunces)] text-5xl">Destination Explorer</h1>
            <p className="mt-3 text-white/90">Spin the globe, discover hotspots, and build your trip with your people.</p>
          </div>
          <Card className="border-white/30 bg-white/15 text-white shadow-none">
            <p className="text-sm text-white/80">Interactive globe</p>
            <div className="mx-auto mt-3 h-36 w-36 rounded-full border border-white/40 bg-gradient-to-br from-tide-400/50 to-sunrise-500/50" />
            <p className="mt-3 text-xs text-white/80">Drag to rotate · Pinch to zoom (demo)</p>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search destination..."
              className="min-w-64 flex-1 rounded-2xl border px-3 py-2"
            />
            <Button variant={saved ? "primary" : "secondary"} onClick={() => setSaved((prev) => !prev)}>
              {saved ? "Saved to wishlist ♥" : "Save to wishlist"}
            </Button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {destinationResults.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedDestination(item)}
                className={`rounded-2xl border p-3 text-left ${selectedDestination.name === item.name ? "border-sunrise-500 bg-sunrise-500/10" : ""}`}
              >
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-zinc-500">
                  {item.travelers} travelers · {item.events} events
                </p>
              </button>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-2xl border p-5">
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent" />
            <div className="relative text-white">
              <p className="text-xs uppercase tracking-wide text-white/80">Deep dive</p>
              <p className="font-[var(--font-fraunces)] text-4xl">{selectedDestination.name}</p>
              <p className="mt-2 text-sm">
                {selectedDestination.travelers} travelers now, {selectedDestination.events} events upcoming
              </p>
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Quick stats</h2>
          <div className="grid gap-2">
            <button type="button" onClick={() => setActiveStat("best")} className="rounded-xl border p-3 text-left text-sm">
              Best time to visit
            </button>
            <button type="button" onClick={() => setActiveStat("safety")} className="rounded-xl border p-3 text-left text-sm">
              Safety score
            </button>
            <button type="button" onClick={() => setActiveStat("community")} className="rounded-xl border p-3 text-left text-sm">
              Community size
            </button>
            <button type="button" onClick={() => setActiveStat("dining")} className="rounded-xl border p-3 text-left text-sm">
              Dining events
            </button>
          </div>
          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
            {activeStat === "best" && `Best months: ${selectedDestination.bestMonths}.`} 
            {activeStat === "safety" && `Safety score: ${selectedDestination.safety}/100 with local support coverage.`}
            {activeStat === "community" && `${selectedDestination.travelers} active travelers this week.`}
            {activeStat === "dining" && `${selectedDestination.events} dining events currently open.`}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Interactive map layers</h2>
          <div className="flex flex-wrap gap-2">
            {layerOptions.map((layer) => (
              <Chip key={layer} active={activeLayers.includes(layer)} onClick={() => toggleLayer(layer)}>
                {layer}
              </Chip>
            ))}
          </div>
          <div className="relative h-64 rounded-2xl border bg-gradient-to-br from-zinc-100 to-zinc-200">
            {activeLayers.includes("Event pins") ? (
              <span className="absolute left-[30%] top-[38%] h-4 w-4 rounded-full bg-sunrise-500 ring-4 ring-sunrise-500/25" />
            ) : null}
            {activeLayers.includes("Traveler heat") ? (
              <span className="absolute left-[55%] top-[52%] h-20 w-20 rounded-full bg-tide-400/20" />
            ) : null}
            {activeLayers.includes("Safety layer") ? (
              <span className="absolute left-[15%] top-[60%] h-16 w-16 rounded-full bg-emerald-400/20" />
            ) : null}
            {activeLayers.includes("Photo hotspots") ? (
              <span className="absolute left-[72%] top-[35%] h-14 w-14 rounded-full bg-amber-300/25" />
            ) : null}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Upcoming events</h2>
          <div className="space-y-2">
            {events.map((event) => (
              <div key={event.title} className="rounded-2xl border p-3">
                <p className="font-semibold">{event.title}</p>
                <p className="text-xs text-zinc-500">
                  {event.time} · {event.attendees} attendees · {event.spots} spots left
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-[var(--font-fraunces)] text-3xl">Community tips</h2>
            <select
              value={tipFilter}
              onChange={(event) => setTipFilter(event.target.value)}
              className="rounded-xl border bg-white px-3 py-2 text-sm"
            >
              <option value="all">All tips</option>
              <option value="transport">Transport</option>
              <option value="food">Food</option>
              <option value="safety">Safety</option>
              <option value="photo">Photo</option>
            </select>
          </div>
          <div className="space-y-2">
            {filteredTips.map((tip) => (
              <div key={tip.id} className="rounded-2xl border p-3">
                <p className="text-sm text-zinc-700">{tip.text}</p>
                <div className="mt-2 flex gap-2">
                  <Button variant="secondary" onClick={() => setUpvotes((prev) => ({ ...prev, [tip.id]: (prev[tip.id] ?? tip.votes) + 1 }))}>
                    Upvote {upvotes[tip.id] ?? tip.votes}
                  </Button>
                  <Button variant="ghost">Save to my trip</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Traveler spotlight</h2>
          {spotlight.map((member) => (
            <div key={member.name} className="rounded-2xl border p-3">
              <p className="font-semibold">
                {member.name} · {member.score}% match
              </p>
              <p className="text-xs text-zinc-500">Common interests: {member.interests.join(", ")}</p>
              <Button className="mt-2">Connect</Button>
            </div>
          ))}
        </Card>
      </section>

      <section>
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">My trip planner</h2>
          <div className="space-y-2">
            {plannerItems.map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border p-3 text-sm">
                <span>{item}</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => moveItem(index, -1)} className="rounded-md border px-2 py-1 text-xs">
                    ↑
                  </button>
                  <button type="button" onClick={() => moveItem(index, 1)} className="rounded-md border px-2 py-1 text-xs">
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary">Share with buddies</Button>
            <Button>Open budget tracker</Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
