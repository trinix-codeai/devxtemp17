"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";

type Conversation = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: boolean;
  trip: string;
};

type MessageItem = {
  from: "me" | "other";
  text: string;
  time: string;
  read?: boolean;
};

const conversations: Conversation[] = [
  { id: "c1", name: "Mina", preview: "Dinner plan looks perfect.", time: "2m", unread: true, trip: "Lisbon · Jun 2026" },
  { id: "c2", name: "Alex", preview: "Want a sunrise hike?", time: "10m", unread: false, trip: "Bali · Jun 2026" },
  { id: "c3", name: "Ravi", preview: "Shared my safety check-in routine.", time: "1h", unread: false, trip: "Bangkok · Aug 2026" }
];

const initialMessages: Record<string, MessageItem[]> = {
  c1: [
    { from: "other", text: "Hey! We match on food + museums.", time: "10:14" },
    { from: "me", text: "Perfect combo. Want to do tapas tonight?", time: "10:16", read: true },
    { from: "other", text: "Yes. I’ll send two options.", time: "10:17" }
  ],
  c2: [
    { from: "other", text: "I found a coastal trail for sunrise.", time: "09:04" },
    { from: "me", text: "Love it. Coffee after?", time: "09:06", read: true }
  ],
  c3: [{ from: "other", text: "I can walk you through safety setup if useful.", time: "Yesterday" }]
};

const translatedPreview = "I can walk you through safety setup if useful. (translated)";

export default function MessagingCenterPage() {
  const [activeConversationId, setActiveConversationId] = useState(conversations[0].id);
  const [messageInput, setMessageInput] = useState("");
  const [messagesByConversation, setMessagesByConversation] = useState(initialMessages);
  const [typing, setTyping] = useState(false);
  const [locationShared, setLocationShared] = useState(false);
  const [shareDuration, setShareDuration] = useState(2);
  const [translationOn, setTranslationOn] = useState(false);
  const [safetyMode, setSafetyMode] = useState("calm");

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeConversationId) ?? conversations[0],
    [activeConversationId]
  );

  const activeMessages = messagesByConversation[activeConversationId] ?? [];

  function sendMessage() {
    if (!messageInput.trim()) return;
    setMessagesByConversation((prev) => ({
      ...prev,
      [activeConversationId]: [
        ...prev[activeConversationId],
        { from: "me", text: messageInput, time: "now", read: false }
      ]
    }));
    setMessageInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMessagesByConversation((prev) => ({
        ...prev,
        [activeConversationId]: [
          ...prev[activeConversationId],
          { from: "other", text: "Great. Locking that in now.", time: "now" }
        ]
      }));
      setTyping(false);
    }, 850);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border bg-white p-8">
        <h1 className="font-[var(--font-fraunces)] text-5xl">Messaging Center</h1>
        <p className="mt-2 text-zinc-600">Conversations that connect, with safety built in.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="space-y-3">
          <h2 className="font-[var(--font-fraunces)] text-3xl">Inbox</h2>
          <div className="space-y-2">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setActiveConversationId(conversation.id)}
                className={`w-full rounded-2xl border p-3 text-left ${activeConversationId === conversation.id ? "border-sunrise-500 bg-sunrise-500/10" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{conversation.name}</p>
                    <p className="text-xs text-zinc-500">{conversation.preview}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{conversation.trip}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">{conversation.time}</p>
                    {conversation.unread ? <span className="mt-2 inline-block h-2.5 w-2.5 rounded-full bg-sunrise-500" /> : null}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <div>
              <p className="font-semibold">{activeConversation.name}</p>
              <p className="text-xs text-zinc-500">{activeConversation.trip}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setLocationShared((prev) => !prev)}>
                {locationShared ? "Stop location" : "Share location"}
              </Button>
              <Button variant="ghost">Report/Block</Button>
            </div>
          </div>

          <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border bg-zinc-50 p-4">
            <div className="text-center text-xs text-zinc-500">Today</div>
            {activeMessages.map((message, index) => (
              <div key={`${message.text}-${index}`} className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                    message.from === "me" ? "bg-sunrise-500 text-white" : "bg-white text-zinc-700"
                  }`}
                >
                  <p>{translationOn && message.from === "other" ? translatedPreview : message.text}</p>
                  <p className={`mt-1 text-[11px] ${message.from === "me" ? "text-white/75" : "text-zinc-400"}`}>
                    {message.time} {message.read ? "✓✓" : message.from === "me" ? "✓" : ""}
                  </p>
                </div>
              </div>
            ))}
            {typing ? <p className="text-xs text-zinc-500">Typing indicator...</p> : null}
          </div>

          <div className="rounded-2xl border bg-zinc-50 p-3 text-sm text-zinc-600">
            We noticed you both love hiking and coffee walks.
          </div>

          <div className="flex flex-wrap gap-2">
            {["Ask about day plans", "Share a location pin", "Send a meetup invite"].map((item) => (
              <Chip key={item} onClick={() => setMessageInput(item)}>
                {item}
              </Chip>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={messageInput}
              onChange={(event) => setMessageInput(event.target.value)}
              placeholder="Write a message..."
              className="flex-1 rounded-2xl border px-3 py-2"
            />
            <Button onClick={sendMessage}>Send</Button>
          </div>

          <div className="grid gap-3 border-t pt-3 md:grid-cols-2">
            <div className="rounded-2xl border p-3">
              <p className="text-xs font-semibold text-zinc-500">Translation</p>
              <Button variant="secondary" className="mt-2" onClick={() => setTranslationOn((prev) => !prev)}>
                {translationOn ? "Disable translation" : "Translate messages"}
              </Button>
            </div>
            <div className="rounded-2xl border p-3">
              <p className="text-xs font-semibold text-zinc-500">Safety integration</p>
              <label className="mt-2 block text-xs text-zinc-600">
                Location duration: {shareDuration}h
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={shareDuration}
                  onChange={(event) => setShareDuration(Number(event.target.value))}
                  className="mt-1 w-full"
                />
              </label>
              <div className="mt-2 flex gap-2">
                <Button variant="secondary">Check-in</Button>
                <Button variant="ghost" onClick={() => setSafetyMode((prev) => (prev === "calm" ? "urgent" : "calm"))}>
                  {safetyMode === "calm" ? "Emergency mode" : "Return calm"}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
