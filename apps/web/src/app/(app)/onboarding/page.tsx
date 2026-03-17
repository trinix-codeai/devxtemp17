"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";

const steps = [
  "Welcome",
  "Travel Style",
  "Social Comfort",
  "Upcoming Trips",
  "Profile Creation",
  "Verification",
  "First Match"
];

const styles = ["Slow and steady", "Adventure seeker", "City explorer", "Nature lover", "Foodie first", "Culture vulture"];

const verificationMethods = ["Email", "Phone", "ID", "Social"];

const demoMatches = [
  { name: "Mina", reason: "Same destination + food interests", score: 92 },
  { name: "Alex", reason: "Similar social comfort and date overlap", score: 89 },
  { name: "Lia", reason: "Shared travel pace and cultural activities", score: 86 }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [comfort, setComfort] = useState(2);
  const [trip, setTrip] = useState({ destination: "Bali", start: "2026-06-12", end: "2026-06-26" });
  const [profile, setProfile] = useState({ bio: "", interests: [] as string[] });
  const [verified, setVerified] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const comfortLabel = useMemo(() => {
    if (comfort === 1) return "Occasional coffee";
    if (comfort === 2) return "Balanced";
    return "Full immersion";
  }, [comfort]);

  function toggleStyle(item: string) {
    setSelectedStyles((prev) => (prev.includes(item) ? prev.filter((value) => value !== item) : [...prev, item]));
  }

  function toggleVerification(item: string) {
    setVerified((prev) => (prev.includes(item) ? prev.filter((value) => value !== item) : [...prev, item]));
  }

  function nextStep() {
    if (step === steps.length - 1) {
      setDone(true);
      return;
    }
    setStep((prev) => prev + 1);
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border mesh-bg p-8 text-white">
        <h1 className="font-[var(--font-fraunces)] text-5xl">Welcome to the tribe</h1>
        <p className="mt-2 text-white/90">So you&apos;re traveling solo. Amazing. Let&apos;s find your people.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-[280px_1fr]">
        <Card className="h-fit space-y-2">
          {steps.map((item, index) => (
            <div
              key={item}
              className={`rounded-xl border px-3 py-2 text-sm ${index === step ? "border-sunrise-500 bg-sunrise-500/10 font-semibold" : ""}`}
            >
              {index + 1}. {item}
            </div>
          ))}
        </Card>

        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sunrise-500">
            Step {step + 1} · {steps[step]}
          </p>

          {step === 0 ? (
            <div className="space-y-3">
              <p className="text-zinc-700">Watch the welcome montage and see how people connect in the first week.</p>
              <div className="h-40 rounded-2xl border bg-gradient-to-br from-sunrise-300/50 to-tide-300/50" />
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-3">
              <p className="text-zinc-700">Show which styles feel like you.</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {styles.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleStyle(item)}
                    className={`rounded-2xl border p-3 text-left text-sm transition hover:-translate-y-1 ${
                      selectedStyles.includes(item) ? "border-sunrise-500 bg-sunrise-500 text-white" : ""
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-3">
              <p className="text-zinc-700">How social do you want to be?</p>
              <input type="range" min={1} max={3} value={comfort} onChange={(event) => setComfort(Number(event.target.value))} className="w-full" />
              <p className="text-sm font-semibold text-zinc-600">{comfortLabel}</p>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm">
                Destination
                <input
                  value={trip.destination}
                  onChange={(event) => setTrip((prev) => ({ ...prev, destination: event.target.value }))}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                />
              </label>
              <label className="text-sm">
                Start
                <input
                  type="date"
                  value={trip.start}
                  onChange={(event) => setTrip((prev) => ({ ...prev, start: event.target.value }))}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                />
              </label>
              <label className="text-sm">
                End
                <input
                  type="date"
                  value={trip.end}
                  onChange={(event) => setTrip((prev) => ({ ...prev, end: event.target.value }))}
                  className="mt-1 w-full rounded-xl border px-3 py-2"
                />
              </label>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-3">
              <textarea
                value={profile.bio}
                onChange={(event) => setProfile((prev) => ({ ...prev, bio: event.target.value }))}
                placeholder="Write a short bio..."
                className="h-24 w-full rounded-xl border px-3 py-2"
              />
              <div className="flex flex-wrap gap-2">
                {["Food", "Culture", "Hiking", "Photography", "Coffee"].map((interest) => (
                  <Chip
                    key={interest}
                    active={profile.interests.includes(interest)}
                    onClick={() =>
                      setProfile((prev) => ({
                        ...prev,
                        interests: prev.interests.includes(interest)
                          ? prev.interests.filter((item) => item !== interest)
                          : [...prev.interests, interest]
                      }))
                    }
                  >
                    {interest}
                  </Chip>
                ))}
              </div>
            </div>
          ) : null}

          {step === 5 ? (
            <div className="space-y-3">
              <p className="text-sm text-zinc-700">Optional verification increases trust and match acceptance.</p>
              <div className="flex flex-wrap gap-2">
                {verificationMethods.map((method) => (
                  <Chip key={method} active={verified.includes(method)} onClick={() => toggleVerification(method)}>
                    {method}
                  </Chip>
                ))}
              </div>
              <p className="text-xs text-zinc-500">Verified badge preview updates instantly.</p>
            </div>
          ) : null}

          {step === 6 ? (
            <div className="space-y-3">
              <p className="text-sm text-zinc-700">Based on your setup, here are 3 preview matches:</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {demoMatches.map((match) => (
                  <div key={match.name} className="rounded-2xl border p-3">
                    <p className="font-semibold">{match.name}</p>
                    <p className="text-xs text-zinc-500">{match.score}%</p>
                    <p className="mt-1 text-xs text-zinc-600">{match.reason}</p>
                    <Button className="mt-2">Send greeting</Button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setStep((prev) => Math.max(0, prev - 1))}>
              Previous
            </Button>
            <Button onClick={nextStep}>{step === steps.length - 1 ? "Finish" : "Next step"}</Button>
          </div>

          {done ? (
            <div className="rounded-2xl border bg-gradient-to-r from-sunrise-500/15 to-tide-400/15 p-4">
              <p className="font-[var(--font-fraunces)] text-3xl">You&apos;re in! Now let&apos;s find your travel tribe.</p>
            </div>
          ) : null}
        </Card>
      </section>
    </div>
  );
}
