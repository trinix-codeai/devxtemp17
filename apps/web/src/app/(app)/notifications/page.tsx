"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type NotificationItem = {
  id: number;
  day: "Today" | "Yesterday" | "This Week";
  type: string;
  icon: string;
  message: string;
  time: string;
  unread: boolean;
};

const seedNotifications: NotificationItem[] = [
  { id: 1, day: "Today", type: "new_match", icon: "✨", message: "New match in Lisbon (91% compatibility)", time: "2m ago", unread: true },
  { id: 2, day: "Today", type: "new_message", icon: "💬", message: "Mina sent you a message", time: "8m ago", unread: true },
  { id: 3, day: "Yesterday", type: "dining_invite", icon: "🍽️", message: "You were invited to Sunset Tapas Walk", time: "Yesterday", unread: false },
  { id: 4, day: "This Week", type: "safety_request", icon: "🛡️", message: "Ravi requested to be your safety buddy", time: "2 days ago", unread: false },
  { id: 5, day: "This Week", type: "checkin", icon: "💓", message: "Check-in reminder set for tomorrow", time: "3 days ago", unread: false }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(seedNotifications);
  const grouped = useMemo(
    () =>
      ["Today", "Yesterday", "This Week"].map((day) => ({
        day,
        items: notifications.filter((item) => item.day === day)
      })),
    [notifications]
  );

  const unreadCount = notifications.filter((item) => item.unread).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }

  function clearAll() {
    setNotifications([]);
  }

  function markRead(id: number) {
    setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  }

  function remove(id: number) {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border bg-white p-8">
        <h1 className="font-[var(--font-fraunces)] text-5xl">Notification Center</h1>
        <p className="mt-2 text-zinc-600">Stay connected without missing what matters.</p>
      </section>

      <section className="flex flex-wrap items-center gap-2">
        <Button onClick={markAllRead}>Mark all as read</Button>
        <Button variant="secondary" onClick={clearAll}>
          Clear all
        </Button>
        <Button variant="ghost">Preferences</Button>
        <span className="rounded-full border px-3 py-1 text-xs font-semibold text-zinc-600">{unreadCount} unread</span>
      </section>

      {notifications.length === 0 ? (
        <Card className="text-center">
          <p className="font-[var(--font-fraunces)] text-3xl">All caught up!</p>
          <p className="mt-2 text-sm text-zinc-600">Time to plan your next adventure.</p>
          <div className="mt-4 flex justify-center gap-2">
            <Button>Browse destinations</Button>
            <Button variant="secondary">Find matches</Button>
          </div>
        </Card>
      ) : (
        <section className="space-y-6">
          {grouped.map((group) => (
            <div key={group.day} className="space-y-2">
              <h2 className="font-[var(--font-fraunces)] text-3xl">{group.day}</h2>
              {group.items.map((item) => (
                <Card key={item.id} className={item.unread ? "border-sunrise-500/40 bg-sunrise-500/5" : ""}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <p className="text-sm font-semibold">{item.message}</p>
                        <p className="text-xs text-zinc-500">{item.time}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" onClick={() => markRead(item.id)}>
                        Mark read
                      </Button>
                      <Button variant="ghost" onClick={() => remove(item.id)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
