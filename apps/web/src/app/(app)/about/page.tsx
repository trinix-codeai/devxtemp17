"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DemoModal } from "@/components/ui/demo-modal";

const timeline = [
  {
    year: "2022",
    title: "Three solo travelers, one hostel rooftop",
    teaser: "We admitted we were all brave in public but lonely at night.",
    story:
      "On a rooftop in Lisbon, we promised to build a place where solo travelers could ask for company without shame.",
    photos: ["Lisbon rooftop", "Handwritten napkin manifesto", "First prototype screenshots"]
  },
  {
    year: "2023",
    title: "First dining circles launched",
    teaser: "58 people joined in week one.",
    story:
      "Dinner became our strongest bridge. Strangers sat down as solo travelers and stood up as tomorrow's plans.",
    photos: ["Bangkok noodles night", "Barcelona tapas table", "Kyoto tea meetup"]
  },
  {
    year: "2024",
    title: "Safety buddy protocol shipped",
    teaser: "Members said this made them finally book the trip.",
    story:
      "We designed safety features to feel supportive, not frightening, with calm check-ins and trusted escalation paths.",
    photos: ["Safety dashboard wireframes", "Member interview clips", "Support playbook"]
  },
  {
    year: "Now",
    title: "Your story starts here",
    teaser: "The next milestone belongs to you.",
    story: "Join a community that understands solo travel emotionally and supports it technically.",
    photos: ["Welcome circle", "First match moment", "Shared dinner laughter"]
  }
];

const team = [
  {
    name: "Ari",
    role: "Co-founder",
    fact: "Has made friends in 14 airport lounges.",
    why: "Joined after a two-month trip where social apps felt transactional and unsafe.",
    travelPhoto: "Sunrise train in Switzerland"
  },
  {
    name: "Mina",
    role: "Safety Lead",
    fact: "Collects local emergency phrase cards.",
    why: "Wanted safety tools that increase freedom instead of anxiety.",
    travelPhoto: "Night market in Taipei"
  },
  {
    name: "Jon",
    role: "Community Designer",
    fact: "Hosts no-phone dinners in every city he visits.",
    why: "Believes rituals, not likes, build belonging.",
    travelPhoto: "Long-table dinner in Porto"
  },
  {
    name: "Sara",
    role: "Member Success",
    fact: "Remembers names after one conversation.",
    why: "Wanted to be the friendly face she wished she had on her first solo trip.",
    travelPhoto: "Solo hike in Peru"
  }
];

const stats = [
  { label: "members", value: 150000, suffix: "+", detail: "Live member map mode is active in 72 countries right now." },
  {
    label: "connections",
    value: 500000,
    suffix: "+",
    detail: "Most connections start with one sentence: Want to grab dinner?"
  },
  { label: "meals shared", value: 50000, suffix: "+", detail: "Dining circles are our #1 trust-building ritual." },
  { label: "countries", value: 72, suffix: "", detail: "From Medellin to Osaka, local communities are always on." }
];

const voices = [
  {
    name: "Emma",
    location: "Bali",
    quote: "I arrived alone and left with two lifelong friends.",
    story: "Our first dinner circle became our weekly anchor for the month.",
    media: "Audio story available"
  },
  {
    name: "Ravi",
    location: "Lisbon",
    quote: "The safety buddy check-ins gave my family peace.",
    story: "I was nervous about solo nights. The system made me feel held, not watched.",
    media: "Video story available"
  },
  {
    name: "Nina",
    location: "Bangkok",
    quote: "Community here feels human, not performative.",
    story: "My first match wasn't romantic or random; it was exactly the travel style fit I needed.",
    media: "Audio story available"
  }
];

function useCounter(target: number): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const step = Math.max(1, Math.floor(target / 80));
    const id = window.setInterval(() => {
      frame += step;
      if (frame >= target) {
        setValue(target);
        window.clearInterval(id);
        return;
      }
      setValue(frame);
    }, 16);

    return () => window.clearInterval(id);
  }, [target]);

  return value;
}

export default function AboutPage() {
  const [selectedMilestone, setSelectedMilestone] = useState<(typeof timeline)[number] | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<(typeof team)[number] | null>(null);
  const [selectedStat, setSelectedStat] = useState<(typeof stats)[number] | null>(null);
  const [voiceIndex, setVoiceIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setVoiceIndex((prev) => (prev + 1) % voices.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border mesh-bg p-8 text-white md:p-12">
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">About us</p>
            <h1 className="mt-3 font-[var(--font-fraunces)] text-4xl leading-tight md:text-6xl">
              We started because we were lonely too.
            </h1>
            <p className="mt-4 max-w-xl text-white/90">Every solo traveler deserves a community.</p>
            <Button className="mt-6">Join Our Story</Button>
          </div>
          <Card className="border-white/25 bg-white/15 text-white shadow-none backdrop-blur">
            <p className="text-sm text-white/80">Montage preview</p>
            <p className="mt-2 font-[var(--font-fraunces)] text-2xl">Real travelers. Real stories. Real support.</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-white/80">
              <div className="rounded-xl border border-white/30 p-3">Dinner circles</div>
              <div className="rounded-xl border border-white/30 p-3">Safety check-ins</div>
              <div className="rounded-xl border border-white/30 p-3">First matches</div>
            </div>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-fraunces)] text-3xl">Interactive Timeline</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {timeline.map((milestone) => (
            <motion.button
              key={milestone.year}
              whileHover={{ y: -4 }}
              type="button"
              onClick={() => setSelectedMilestone(milestone)}
              className="group rounded-3xl border bg-white p-5 text-left"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">{milestone.year}</p>
              <p className="mt-2 font-[var(--font-fraunces)] text-2xl">{milestone.title}</p>
              <p className="mt-2 text-sm text-zinc-600">{milestone.teaser}</p>
              <p className="mt-3 text-xs font-semibold text-tide-400 opacity-0 transition group-hover:opacity-100">
                Click to open memory
              </p>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-fraunces)] text-3xl">Team, not headshots</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <div className="relative h-72 overflow-hidden rounded-2xl border bg-zinc-50">
              {team.map((member, index) => (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => setSelectedTeam(member)}
                  className="absolute grid h-24 w-24 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-sunrise-400 to-tide-400 text-sm font-bold text-white shadow-lg transition hover:scale-105"
                  style={{
                    top: `${14 + (index % 2) * 34}%`,
                    left: `${12 + index * 18}%`
                  }}
                >
                  {member.name}
                </button>
              ))}
            </div>
          </Card>
          <div className="grid gap-3">
            {team.map((member) => (
              <Card key={member.name} className="p-4">
                <p className="font-semibold">{member.name}</p>
                <p className="text-xs text-zinc-500">{member.role}</p>
                <p className="mt-1 text-sm text-zinc-700">{member.fact}</p>
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" onClick={() => setSelectedTeam(member)}>
                    Say hi
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-fraunces)] text-3xl">Impact Numbers</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => setSelectedStat(stat)}
              className="rounded-3xl border bg-white p-5 text-left transition hover:-translate-y-1"
            >
              <p className="sun-counter font-[var(--font-fraunces)] text-4xl">
                <CounterValue target={stat.value} />
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm font-semibold capitalize text-zinc-600">{stat.label}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Community Voices</h2>
          <Button variant="secondary">Add your story</Button>
        </div>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">Now playing</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-3xl">{voices[voiceIndex].quote}</p>
          <p className="mt-2 text-sm text-zinc-600">
            {voices[voiceIndex].name} · {voices[voiceIndex].location}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {voices.map((voice, index) => (
              <button
                key={voice.name}
                type="button"
                onClick={() => setVoiceIndex(index)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  index === voiceIndex ? "border-sunrise-500 bg-sunrise-500 text-white" : "text-zinc-600"
                }`}
              >
                {voice.name}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-700">{voices[voiceIndex].story}</p>
          <p className="mt-2 text-xs font-semibold text-tide-500">{voices[voiceIndex].media}</p>
        </Card>
      </section>

      <DemoModal
        open={Boolean(selectedMilestone)}
        title={selectedMilestone?.title ?? ""}
        onClose={() => setSelectedMilestone(null)}
      >
        <p className="text-zinc-700">{selectedMilestone?.story}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {selectedMilestone?.photos.map((photo) => (
            <div key={photo} className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
              {photo}
            </div>
          ))}
        </div>
      </DemoModal>

      <DemoModal open={Boolean(selectedTeam)} title={selectedTeam?.name ?? ""} onClose={() => setSelectedTeam(null)}>
        <p className="text-sm font-semibold text-tide-500">{selectedTeam?.role}</p>
        <p className="mt-3 text-zinc-700">{selectedTeam?.why}</p>
        <div className="mt-4 rounded-2xl border bg-zinc-50 p-4 text-sm text-zinc-600">
          Personal travel photo: {selectedTeam?.travelPhoto}
        </div>
        <div className="mt-4 flex gap-2">
          <Button>Say hi</Button>
          <Button variant="secondary">Message</Button>
        </div>
      </DemoModal>

      <DemoModal open={Boolean(selectedStat)} title="Impact Story" onClose={() => setSelectedStat(null)}>
        <p className="font-[var(--font-fraunces)] text-4xl sun-counter">
          {selectedStat?.value.toLocaleString()}
          {selectedStat?.suffix}
        </p>
        <p className="mt-2 text-sm capitalize text-zinc-500">{selectedStat?.label}</p>
        <p className="mt-4 text-zinc-700">{selectedStat?.detail}</p>
      </DemoModal>
    </div>
  );
}

function CounterValue({ target }: { target: number }) {
  const value = useCounter(target);
  return <>{value.toLocaleString()}</>;
}
