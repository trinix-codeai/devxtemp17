import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  { id: "1", city: "Barcelona", venue: "La Bodega", seats: "2 seats left" },
  { id: "2", city: "Bangkok", venue: "Riverside Grill", seats: "4 seats left" }
];

export default function DiningPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-[var(--font-fraunces)] text-4xl">Dining Circles</h1>
        <Button>Create Event</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {events.map((event) => (
          <Card key={event.id}>
            <p className="font-[var(--font-fraunces)] text-2xl">{event.city}</p>
            <p className="text-zinc-600">{event.venue}</p>
            <p className="mt-2 text-sm text-zinc-500">{event.seats}</p>
            <Button className="mt-4">Join Dinner</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}