import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-[var(--font-fraunces)] text-4xl">Welcome back, traveler</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-zinc-500">Active Matches</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-3xl text-sunrise-500">12</p>
        </Card>
        <Card>
          <p className="text-sm text-zinc-500">Pending Connections</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-3xl text-sunrise-500">4</p>
        </Card>
        <Card>
          <p className="text-sm text-zinc-500">Safety Score</p>
          <p className="mt-2 font-[var(--font-fraunces)] text-3xl text-sunrise-500">98</p>
        </Card>
      </div>
    </div>
  );
}