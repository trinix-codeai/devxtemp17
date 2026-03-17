"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";

const safetyStats = [
  { title: "99.98% Safe Travel Rate", detail: "Resolved incidents are reviewed with members and support teams weekly." },
  { title: "47,382 Active Safety Buddies", detail: "Buddy map currently shows high activity in Lisbon, Tokyo, and Mexico City." },
  { title: "1.8M Check-ins Completed", detail: "Live feed shows check-ins every minute during peak travel hours." },
  { title: "24/7 Support · 2 min response", detail: "Support specialists rotate by timezone with escalation playbooks." }
];

export default function SafetyCenterPage() {
  const [buddyAdded, setBuddyAdded] = useState(false);
  const [checkInSent, setCheckInSent] = useState(false);
  const [locationSharing, setLocationSharing] = useState(false);
  const [shareDuration, setShareDuration] = useState(3);
  const [frequency, setFrequency] = useState(12);
  const [emergencyStep, setEmergencyStep] = useState(1);
  const [selectedStat, setSelectedStat] = useState<number>(0);
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [contactSaved, setContactSaved] = useState(false);

  const protectionScore = useMemo(() => {
    const base = 58;
    const buddyScore = buddyAdded ? 14 : 0;
    const checkInScore = checkInSent ? 12 : 0;
    const locationScore = locationSharing ? 10 : 0;
    const reminderScore = frequency <= 6 ? 10 : frequency <= 12 ? 7 : 4;
    return Math.min(100, base + buddyScore + checkInScore + locationScore + reminderScore);
  }, [buddyAdded, checkInSent, locationSharing, frequency]);

  const gaugeDegrees = (protectionScore / 100) * 360;

  function saveContact() {
    if (!contact.name || !contact.phone) return;
    setContactSaved(true);
  }

  return (
    <div className="space-y-8">
      <section className="mesh-bg rounded-3xl border p-8 text-white">
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <h1 className="font-[var(--font-fraunces)] text-5xl">Safety isn&apos;t scary. It&apos;s freedom.</h1>
            <p className="mt-3 max-w-2xl text-white/90">Travel with confidence, knowing we&apos;re always here.</p>
          </div>
          <div className="mx-auto grid h-36 w-36 place-items-center rounded-full border-4 border-white/50 bg-white/10">
            <div className="h-20 w-20 rounded-full border border-white/60 bg-white/20" />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Safety Buddy System</h2>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setBuddyAdded(true)}>Add demo buddy</Button>
            <Button variant="secondary" onClick={() => setCheckInSent(true)}>
              Send test check-in
            </Button>
          </div>
          <p className="text-sm text-zinc-600">
            {buddyAdded ? "Buddy added." : "No buddy yet."} {checkInSent ? "Check-in confirmed." : "Try a demo check-in."}
          </p>
          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
            Escalation preview: missed check-in → buddy ping (2 min) → support ping (5 min) → emergency protocol.
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Location Sharing</h2>
          <div className="flex items-center justify-between rounded-2xl border p-3">
            <span className="text-sm font-semibold">Live location</span>
            <button
              type="button"
              className={`h-8 w-16 rounded-full p-1 transition ${locationSharing ? "bg-sunrise-500" : "bg-zinc-300"}`}
              onClick={() => setLocationSharing((prev) => !prev)}
            >
              <span
                className={`block h-6 w-6 rounded-full bg-white transition ${locationSharing ? "translate-x-8" : ""}`}
              />
            </button>
          </div>
          <label className="block text-sm">
            Share duration: {shareDuration} hours
            <input
              type="range"
              min={1}
              max={12}
              value={shareDuration}
              onChange={(event) => setShareDuration(Number(event.target.value))}
              className="mt-2 w-full"
            />
          </label>
          <p className="text-sm text-zinc-600">Privacy: buddies only, auto-expire, no continuous historical tracking.</p>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Check-in System</h2>
          <label className="block text-sm">
            Reminder frequency: every {frequency} hours
            <input
              type="range"
              min={3}
              max={24}
              step={3}
              value={frequency}
              onChange={(event) => setFrequency(Number(event.target.value))}
              className="mt-2 w-full"
            />
          </label>
          <div className="rounded-2xl border bg-zinc-50 p-4">
            <p className="text-sm text-zinc-600">Demo notification: “Time to check in. One tap updates your buddies.”</p>
            <Button className="mt-3">I&apos;m safe</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["No response", "Buddy nudged", "Support contacted", "Resolved"].map((label, index) => (
              <Chip key={label} active={index + 1 === emergencyStep} onClick={() => setEmergencyStep(index + 1)}>
                {label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Safety Score</h2>
          <div className="mx-auto grid h-44 w-44 place-items-center rounded-full border bg-zinc-50">
            <div
              className="grid h-36 w-36 place-items-center rounded-full"
              style={{ background: `conic-gradient(#ff7f4a ${gaugeDegrees}deg, #e5e7eb ${gaugeDegrees}deg)` }}
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-white">
                <p className="font-[var(--font-fraunces)] text-3xl">{protectionScore}</p>
                <p className="text-xs text-zinc-500">Protection level</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-zinc-600">Click each module above to improve this score and unlock premium safety tiers.</p>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-fraunces)] text-3xl">Safety in numbers</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {safetyStats.map((stat, index) => (
            <button
              key={stat.title}
              type="button"
              onClick={() => setSelectedStat(index)}
              className={`rounded-2xl border p-4 text-left ${selectedStat === index ? "border-sunrise-500 bg-sunrise-500/10" : "bg-white"}`}
            >
              <p className="font-[var(--font-fraunces)] text-2xl">{stat.title}</p>
            </button>
          ))}
        </div>
        <Card>
          <p className="text-sm text-zinc-600">{safetyStats[selectedStat].detail}</p>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <Card className="space-y-4">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Emergency Protocol</h2>
          <div className="grid gap-2 sm:grid-cols-4">
            {[1, 2, 3, 4].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => setEmergencyStep(step)}
                className={`rounded-xl border px-3 py-2 text-sm ${emergencyStep === step ? "border-sunrise-500 bg-sunrise-500 text-white" : ""}`}
              >
                Step {step}
              </button>
            ))}
          </div>
          <p className="text-sm text-zinc-600">
            {emergencyStep === 1 && "Step 1: In-app check + contextual prompt to confirm status."}
            {emergencyStep === 2 && "Step 2: Safety buddy alerted with latest location and status."}
            {emergencyStep === 3 && "Step 3: Support team engages with escalation script."}
            {emergencyStep === 4 && "Step 4: Emergency contacts receive concise actionable summary."}
          </p>
          <Button variant="secondary">Practice mode</Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Emergency Contact Setup</h2>
          <input
            placeholder="Contact name"
            value={contact.name}
            onChange={(event) => setContact((prev) => ({ ...prev, name: event.target.value }))}
            className="w-full rounded-xl border px-3 py-2"
          />
          <input
            placeholder="Phone"
            value={contact.phone}
            onChange={(event) => setContact((prev) => ({ ...prev, phone: event.target.value }))}
            className="w-full rounded-xl border px-3 py-2"
          />
          <Button onClick={saveContact}>Add demo contact</Button>
          {contactSaved ? (
            <div className="rounded-xl border bg-zinc-50 p-3 text-sm text-zinc-600">
              Demo sent: {contact.name} receives check-in summaries and urgent alerts only.
            </div>
          ) : null}
        </Card>
      </section>
    </div>
  );
}
