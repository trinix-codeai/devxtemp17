"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const baseFeed = [
  "Alex and Mina just connected in Lisbon",
  "New dinner circle opened in Barcelona (2 spots left)",
  "Safety check-in completed by Ravi in Tokyo",
  "Photo story posted from Bangkok market tour",
  "Community tip trending: late-night transit options"
];

const hotspots = [
  { city: "Lisbon", x: "20%", y: "44%", travelers: 31, events: 7 },
  { city: "Barcelona", x: "26%", y: "40%", travelers: 38, events: 9 },
  { city: "Bangkok", x: "69%", y: "55%", travelers: 52, events: 15 },
  { city: "Bali", x: "77%", y: "61%", travelers: 47, events: 12 }
];

const eventCards = [
  { type: "Dining", destination: "Lisbon", time: "Tonight 8:00 PM", attendees: 5, spots: 2 },
  { type: "Meetup", destination: "Barcelona", time: "Tomorrow 10:00 AM", attendees: 8, spots: 1 },
  { type: "Dining", destination: "Bangkok", time: "Fri 7:30 PM", attendees: 4, spots: 3 }
];

const discussions = [
  "Best first-night routine when arriving solo?",
  "Favorite low-pressure icebreakers that actually work",
  "Safe late-night transport tips by city",
  "Trip overlap thread: Lisbon in June"
];

const spotlight = [
  { title: "Host of the Month", name: "Mina", detail: "19 dining circles hosted" },
  { title: "Safety Champion", name: "Ravi", detail: "142 buddy check-ins completed" },
  { title: "Newcomer of the Week", name: "Sara", detail: "8 connections in first 10 days" },
  { title: "Globetrotter", name: "Jon", detail: "32 countries with Solo Not Alone" }
];

export default function CommunityHubPage() {
  const [feed, setFeed] = useState(baseFeed);
  const [selectedHotspot, setSelectedHotspot] = useState(hotspots[0]);
  const [stats, setStats] = useState({ online: 1284, today: 962, meals: 4387, checkIns: 9122 });
  const [icebreaker, setIcebreaker] = useState("Hi everyone! I’m traveling solo to Lisbon next month.");
  const [introSent, setIntroSent] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStats((prev) => ({
        online: prev.online + Math.floor(Math.random() * 3),
        today: prev.today + Math.floor(Math.random() * 2),
        meals: prev.meals + Math.floor(Math.random() * 2),
        checkIns: prev.checkIns + Math.floor(Math.random() * 5)
      }));
    }, 1600);
    return () => window.clearInterval(id);
  }, []);

  const feedCards = useMemo(() => feed.map((item, index) => ({ id: index, text: item })), [feed]);

  function loadMoreFeed() {
    setFeed((prev) => [...prev, ...baseFeed.map((item, index) => `${item} · update ${prev.length + index + 1}`)]);
  }

  function sendIntro() {
    if (!icebreaker.trim()) return;
    setIntroSent(true);
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border mesh-bg p-8 text-white">
        <h1 className="font-[var(--font-fraunces)] text-5xl">Community Hub</h1>
        <p className="mt-2 max-w-2xl text-white/90">Living social space where travelers connect in real time.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-3">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Live activity feed</h2>
          <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
            {feedCards.map((item) => (
              <div key={item.id} className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-700">
                {item.text}
              </div>
            ))}
          </div>
          <Button variant="secondary" onClick={loadMoreFeed}>
            Load more
          </Button>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Community stats</h2>
          <div className="grid gap-2 text-sm">
            <div className="rounded-xl border p-3">Members online now: {stats.online.toLocaleString()}</div>
            <div className="rounded-xl border p-3">Connections made today: {stats.today.toLocaleString()}</div>
            <div className="rounded-xl border p-3">Meals shared this week: {stats.meals.toLocaleString()}</div>
            <div className="rounded-xl border p-3">Check-ins completed: {stats.checkIns.toLocaleString()}</div>
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Destination heat map</h2>
          <div className="relative h-72 rounded-2xl border bg-gradient-to-br from-zinc-100 to-zinc-200">
            {hotspots.map((spot) => (
              <button
                key={spot.city}
                type="button"
                onClick={() => setSelectedHotspot(spot)}
                style={{ left: spot.x, top: spot.y }}
                className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sunrise-500 ring-8 ring-sunrise-500/20"
              />
            ))}
          </div>
          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-700">
            <p className="font-semibold">{selectedHotspot.city}</p>
            <p>
              {selectedHotspot.travelers} travelers · {selectedHotspot.events} upcoming events
            </p>
            <Button className="mt-2">Connect with members there</Button>
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Upcoming events</h2>
          <div className="space-y-2 overflow-x-auto">
            {eventCards.map((event) => (
              <div key={event.destination + event.time} className="rounded-2xl border p-3">
                <p className="text-xs font-semibold text-sunrise-500">{event.type}</p>
                <p className="font-semibold">{event.destination}</p>
                <p className="text-xs text-zinc-500">
                  {event.time} · {event.attendees} attendees · {event.spots} spots left
                </p>
                <Button className="mt-2">Join</Button>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Member spotlights</h2>
          <div className="grid gap-2">
            {spotlight.map((item) => (
              <div key={item.title} className="rounded-2xl border p-3">
                <p className="text-xs font-semibold text-tide-500">{item.title}</p>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-zinc-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Trending discussions</h2>
          <div className="space-y-2">
            {discussions.map((topic) => (
              <button key={topic} type="button" className="w-full rounded-2xl border p-3 text-left text-sm hover:bg-zinc-50">
                {topic}
              </button>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Join the conversation</h2>
          <p className="text-sm text-zinc-600">Say hello to the community. Welcome committee will respond.</p>
          <textarea
            value={icebreaker}
            onChange={(event) => setIcebreaker(event.target.value)}
            className="h-24 w-full rounded-2xl border px-3 py-2"
          />
          <div className="flex flex-wrap gap-2">
            <Button onClick={sendIntro}>Introduce yourself</Button>
            <Button variant="secondary" onClick={() => setIcebreaker("Anyone in Barcelona this weekend for museums + dinner?")}>
              Suggested icebreaker
            </Button>
          </div>
          {introSent ? <p className="text-sm text-zinc-600">Posted. 3 welcome committee members are typing…</p> : null}
        </Card>
      </section>
    </div>
  );
}
