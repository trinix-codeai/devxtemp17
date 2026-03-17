import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SafetyPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-[var(--font-fraunces)] text-4xl">Safety Hub</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-zinc-500">Next Check-in</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-2xl">25 minutes</p>
          <Button className="mt-4 w-full">I&apos;m safe</Button>
        </Card>
        <Card>
          <p className="text-sm text-zinc-500">Active Buddies</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-2xl">3</p>
          <p className="mt-1 text-sm text-zinc-600">Alex, Maria, Ravi</p>
        </Card>
        <Card>
          <p className="text-sm text-zinc-500">Emergency Contacts</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-2xl">2</p>
          <p className="mt-1 text-sm text-zinc-600">Configured and verified</p>
        </Card>
      </div>
    </div>
  );
}