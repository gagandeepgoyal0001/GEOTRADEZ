"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Send, Paperclip, Phone, Video, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { creators } from "@/lib/data";
import { timeAgo } from "@/lib/utils";

type Thread = {
  id: string;
  name: string;
  handle: string;
  preview: string;
  lastAt: string;
  unread: number;
  online: boolean;
};

const baseThreads: Thread[] = creators.map((c, i) => ({
  id: c.id,
  name: c.name,
  handle: c.handle,
  preview: [
    "Just sent the second revision — let me know!",
    "Thanks! Funds are in escrow now.",
    "Loved your last drop. Wanna collab?",
    "Project files are uploading.",
    "Booking your next slot.",
    "🔥",
  ][i % 6],
  lastAt: new Date(Date.now() - i * 60_000 * 7).toISOString(),
  unread: i % 3 === 0 ? i + 1 : 0,
  online: i % 2 === 0,
}));

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(baseThreads[0].id);
  const active = baseThreads.find((t) => t.id === activeId)!;

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Messages</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Your <span className="text-gradient">workspace inbox.</span>
            </h1>
            <p className="mt-3 max-w-xl text-zinc-400">
              Real-time DMs, group chats, files, voice & video — and an AI assistant
              that summarizes long threads.
            </p>
          </div>
          <button className="btn-primary text-sm">
            <Sparkles className="h-4 w-4" /> AI summary
          </button>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-7xl px-4 md:px-6">
        <GlassCard strong className="overflow-hidden">
          <div className="grid h-[680px] grid-cols-12">
            <aside className="col-span-12 border-r border-white/[0.06] md:col-span-4 lg:col-span-3">
              <div className="border-b border-white/[0.06] p-3">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 text-zinc-400" />
                  <input
                    placeholder="Search messages…"
                    className="flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
              </div>
              <ul className="overflow-y-auto">
                {baseThreads.map((t) => (
                  <li key={t.id}>
                    <button
                      onClick={() => setActiveId(t.id)}
                      className={`flex w-full items-center gap-3 border-b border-white/[0.04] px-4 py-3 text-left transition ${
                        activeId === t.id
                          ? "bg-white/[0.06]"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="relative">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400" />
                        <span
                          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-ink-850 ${
                            t.online ? "bg-emerald-400" : "bg-zinc-500"
                          }`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-sm font-medium text-white">
                            {t.name}
                          </span>
                          <span className="shrink-0 text-[10px] text-zinc-500">
                            {timeAgo(t.lastAt)}
                          </span>
                        </div>
                        <div className="truncate text-xs text-zinc-400">{t.preview}</div>
                      </div>
                      {t.unread > 0 && (
                        <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1.5 text-[10px] font-medium text-white">
                          {t.unread}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Conversation */}
            <section className="col-span-12 flex flex-col md:col-span-8 lg:col-span-9">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                  <div>
                    <div className="text-sm font-medium text-white">{active.name}</div>
                    <div className="text-[11px] text-zinc-400">
                      @{active.handle} · {active.online ? "Online" : "Offline"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[Phone, Video].map((I, i) => (
                    <button
                      key={i}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-300 hover:bg-white/[0.06]"
                    >
                      <I className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {[
                  { who: "them", text: "Hey! Loved your portfolio. Are you taking on a 30-second AI launch video?" },
                  { who: "me",   text: "Yes — slots open next week. I&apos;ll send a quick brief form." },
                  { who: "them", text: "Perfect. Just funded the project — escrow is live." },
                  { who: "me",   text: "Got it. First cut by Monday." },
                ].map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={`flex ${m.who === "me" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.who === "me"
                          ? "bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-zinc-100 ring-1 ring-violet-400/20"
                          : "bg-white/[0.05] text-zinc-200 ring-1 ring-white/[0.06]"
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-white/[0.06] p-3">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/70 p-2">
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <input
                    placeholder={`Message ${active.name}…`}
                    className="flex-1 bg-transparent px-1 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                  <button className="btn-primary text-xs">
                    <Send className="h-3.5 w-3.5" /> Send
                  </button>
                </div>
              </div>
            </section>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
