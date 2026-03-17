"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const initialTrips = [
  { id: "1", destination: "Bali", dates: "2026-06-12 to 2026-06-26", status: "UPCOMING" },
  { id: "2", destination: "Lisbon", dates: "2026-07-03 to 2026-07-11", status: "UPCOMING" }
];

export default function TripsPage() {
  const [trips] = useState(initialTrips);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-[var(--font-fraunces)] text-4xl">Your Trips</h1>
        <Button>Create Trip</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {trips.map((trip) => (
          <Card key={trip.id}>
            <p className="font-[var(--font-fraunces)] text-2xl">{trip.destination}</p>
            <p className="text-sm text-zinc-600">{trip.dates}</p>
            <p className="mt-2 inline-flex rounded-full bg-tide-400/20 px-3 py-1 text-xs font-semibold text-tide-700">
              {trip.status}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}