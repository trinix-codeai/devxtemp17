"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";

const travelerCounts: Record<string, number> = {
  Bali: 47,
  Lisbon: 31,
  Barcelona: 38,
  Bangkok: 52
};

const quizQuestions = [
  {
    id: "pace",
    question: "Your ideal day pace?",
    options: ["Slow", "Balanced", "High-energy"]
  },
  {
    id: "group",
    question: "How social do you want this trip?",
    options: ["Occasional", "Balanced", "Full immersion"]
  },
  {
    id: "focus",
    question: "What matters most?",
    options: ["Food", "Culture", "Adventure"]
  }
];

const demoMatches = [
  { name: "Mina", age: 31, interests: ["food", "culture"], reason: "Overlapping dates + similar pace" },
  { name: "Alex", age: 29, interests: ["adventure", "coffee"], reason: "Shared hiking and social style" },
  { name: "Jon", age: 35, interests: ["culture", "museums"], reason: "Same destination and interests" }
];

const chatScript = [
  { from: "other", text: "Hey! Saw we both love street food." },
  { from: "me", text: "Yes, I made a list already. Want to compare?" },
  { from: "other", text: "Absolutely. Also up for a market tour?" }
];

const mapEvents = [
  { city: "Barcelona", x: "22%", y: "46%", title: "Tapas Circle", attendees: 5 },
  { city: "Bangkok", x: "70%", y: "56%", title: "Riverside Dinner", attendees: 4 },
  { city: "Lisbon", x: "14%", y: "40%", title: "Sunset Supper", attendees: 3 }
];

export default function HowItWorksPage() {
  const [destination, setDestination] = useState<keyof typeof travelerCounts>("Bali");
  const [dateRange, setDateRange] = useState({ start: "2026-06-12", end: "2026-06-26" });
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [ageFilter, setAgeFilter] = useState<[number, number]>([24, 36]);
  const [interestFilter, setInterestFilter] = useState<string>("all");
  const [chatInput, setChatInput] = useState("");
  const [chatDemo, setChatDemo] = useState(chatScript);
  const [typing, setTyping] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<(typeof mapEvents)[number] | null>(mapEvents[0]);
  const [buddyAdded, setBuddyAdded] = useState(false);
  const [checkInSent, setCheckInSent] = useState(false);
  const [escalated, setEscalated] = useState(false);

  const filteredMatches = useMemo(
    () =>
      demoMatches.filter(
        (match) =>
          match.age >= ageFilter[0] &&
          match.age <= ageFilter[1] &&
          (interestFilter === "all" || match.interests.includes(interestFilter))
      ),
    [ageFilter, interestFilter]
  );

  const quizScore = Object.keys(quizAnswers).length;
  const previewPercent = Math.min(98, 55 + quizScore * 12);

  function sendChatMessage() {
    if (!chatInput.trim()) return;
    setChatDemo((prev) => [...prev, { from: "me", text: chatInput }]);
    setChatInput("");
    setTyping(true);
    window.setTimeout(() => {
      setChatDemo((prev) => [...prev, { from: "other", text: "Love that. Let's lock it in." }]);
      setTyping(false);
    }, 900);
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border mesh-bg p-8 text-white">
        <h1 className="font-[var(--font-fraunces)] text-5xl">How it works</h1>
        <p className="mt-3 max-w-2xl text-white/90">
          A guided flow designed for confidence, compatibility, and real-world connection.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Step 1 · Tell us your journey</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">Destination + dates + style</h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(travelerCounts).map((city) => (
              <Chip key={city} active={destination === city} onClick={() => setDestination(city as keyof typeof travelerCounts)}>
                {city}
              </Chip>
            ))}
          </div>
          <p className="rounded-2xl border bg-zinc-50 p-3 text-sm">
            <strong>{travelerCounts[destination]}</strong> travelers currently planning {destination}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Start date
              <input
                type="date"
                value={dateRange.start}
                onChange={(event) => setDateRange((prev) => ({ ...prev, start: event.target.value }))}
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2"
              />
            </label>
            <label className="text-sm">
              End date
              <input
                type="date"
                value={dateRange.end}
                onChange={(event) => setDateRange((prev) => ({ ...prev, end: event.target.value }))}
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2"
              />
            </label>
          </div>
          <div className="space-y-3 rounded-2xl border bg-zinc-50 p-4">
            <p className="text-sm font-semibold">Travel style quiz</p>
            {quizQuestions.map((item) => (
              <div key={item.id}>
                <p className="text-sm text-zinc-600">{item.question}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.options.map((option) => (
                    <Chip
                      key={option}
                      active={quizAnswers[item.id] === option}
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: option }))}
                    >
                      {option}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-sm text-zinc-600">Preview compatibility: {previewPercent}%</p>
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Step 2 · Meet your matches</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">Filter and understand fit</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Age range
              <input
                type="range"
                min={18}
                max={50}
                value={ageFilter[1]}
                onChange={(event) => setAgeFilter([ageFilter[0], Number(event.target.value)])}
                className="mt-1 w-full"
              />
              <span className="text-xs text-zinc-500">
                {ageFilter[0]} - {ageFilter[1]}
              </span>
            </label>
            <label className="text-sm">
              Interest
              <select
                value={interestFilter}
                onChange={(event) => setInterestFilter(event.target.value)}
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2"
              >
                <option value="all">All</option>
                <option value="food">Food</option>
                <option value="culture">Culture</option>
                <option value="adventure">Adventure</option>
                <option value="coffee">Coffee</option>
              </select>
            </label>
          </div>
          <div className="space-y-3">
            {filteredMatches.map((match) => (
              <div key={match.name} className="rounded-2xl border p-4 transition hover:-translate-y-1">
                <p className="font-semibold">
                  {match.name} · {match.age}
                </p>
                <p className="mt-1 text-xs text-zinc-500">Interests: {match.interests.join(", ")}</p>
                <details className="mt-2 text-sm text-zinc-600">
                  <summary className="cursor-pointer font-semibold text-tide-500">Why we matched</summary>
                  <p className="mt-1">{match.reason}</p>
                </details>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Step 3 · Connect & chat</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">Sandbox conversation</h2>
          <div className="h-72 space-y-2 overflow-y-auto rounded-2xl border bg-zinc-50 p-3">
            {chatDemo.map((message, index) => (
              <div
                key={`${message.text}-${index}`}
                className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm ${
                  message.from === "me" ? "ml-auto bg-sunrise-500 text-white" : "bg-white text-zinc-700"
                }`}
              >
                {message.text}
              </div>
            ))}
            {typing ? <p className="text-xs text-zinc-500">Typing...</p> : null}
          </div>
          <div className="flex gap-2">
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              placeholder="Try an icebreaker..."
              className="flex-1 rounded-2xl border px-3 py-2"
            />
            <Button onClick={sendChatMessage}>Send</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Favorite meal so far?", "Sunrise walk tomorrow?", "Museum + coffee plan?"].map((icebreaker) => (
              <Chip key={icebreaker} onClick={() => setChatInput(icebreaker)}>
                {icebreaker}
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Step 4 · Meet in person</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">Interactive event map</h2>
          <div className="relative h-64 rounded-2xl border bg-gradient-to-br from-zinc-100 to-zinc-200">
            {mapEvents.map((event) => (
              <button
                key={event.title}
                type="button"
                onClick={() => setSelectedEvent(event)}
                style={{ left: event.x, top: event.y }}
                className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sunrise-500 ring-4 ring-sunrise-500/20"
              />
            ))}
          </div>
          {selectedEvent ? (
            <div className="rounded-2xl border bg-zinc-50 p-3 text-sm">
              <p className="font-semibold">{selectedEvent.title}</p>
              <p className="text-zinc-600">
                {selectedEvent.city} · {selectedEvent.attendees} attendees
              </p>
              <Button variant="secondary" className="mt-2">
                Join waitlist
              </Button>
            </div>
          ) : null}
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Step 5 · Stay safe</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">Safety dashboard demo</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setBuddyAdded(true)}
              className={`rounded-2xl border p-3 text-sm ${buddyAdded ? "border-sunrise-500 bg-sunrise-500/10" : ""}`}
            >
              Add test buddy
            </button>
            <button
              type="button"
              onClick={() => setCheckInSent(true)}
              className={`rounded-2xl border p-3 text-sm ${checkInSent ? "border-tide-400 bg-tide-400/10" : ""}`}
            >
              Send check-in
            </button>
            <button
              type="button"
              onClick={() => setEscalated(true)}
              className={`rounded-2xl border p-3 text-sm ${escalated ? "border-amber-400 bg-amber-100" : ""}`}
            >
              Simulate escalation
            </button>
          </div>
          <p className="text-sm text-zinc-600">
            Status: {buddyAdded ? "Buddy added." : "No buddy yet"} {checkInSent ? "Check-in received." : ""}{" "}
            {escalated ? "Escalation path tested." : ""}
          </p>
        </Card>
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Try it now</p>
          <h2 className="font-[var(--font-fraunces)] text-3xl">5-minute sandbox mode</h2>
          <p className="text-sm text-zinc-600">
            Explore matching, messaging, dining, and safety with demo data. No account required.
          </p>
          <Button>Start Sandbox Demo</Button>
        </Card>
      </section>
    </div>
  );
}
