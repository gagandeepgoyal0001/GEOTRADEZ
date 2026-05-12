"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Hash, Megaphone, Send, Mic, Smile, Paperclip, Pin, Users,
  Search, Plus,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { channels, messages, creators } from "@/lib/data";
import { formatCompact, timeAgo } from "@/lib/utils";

export default function CommunityPage() {
  const [activeId, setActiveId] = useState(channels[0].id);
  const active = channels.find((c) => c.id === activeId)!;
  const channelMsgs = useMemo(
    () => messages.filter((m) => m.channelId === activeId),
    [activeId]
  );

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="text-center">
          <span className="eyebrow">Community</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-gradient">A creator-first</span> social network.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Channels, voice rooms, events, and DMs — designed for collaboration,
            not doom-scrolling.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 md:px-6">
        <GlassCard strong className="overflow-hidden">
          <div className="grid h-[680px] grid-cols-12">
            {/* Channels */}
            <aside className="col-span-12 hidden flex-col border-r border-white/[0.06] md:col-span-3 md:flex">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3.5">
                <div className="font-display text-sm font-medium text-white">
                  Channels
                </div>
                <button className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="px-3 py-3">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 text-zinc-400" />
                  <input
                    placeholder="Find a channel"
                    className="flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-2 pb-4">
                {(["global", "creators", "ai", "showcase", "trade"] as const).map((cat) => (
                  <div key={cat} className="mb-4">
                    <p className="px-2 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                      {cat}
                    </p>
                    {channels.filter((c) => c.category === cat).map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setActiveId(c.id)}
                        className={`group flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition ${
                          activeId === c.id
                            ? "bg-white/[0.07] text-white"
                            : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        <Hash className="h-3.5 w-3.5 text-zinc-500 group-hover:text-violet-300" />
                        <span className="truncate">{c.name}</span>
                        {c.unread && (
                          <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500/30 px-1.5 text-[10px] text-violet-200 ring-1 ring-violet-400/40">
                            {c.unread}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </aside>

            {/* Chat area */}
            <section className="col-span-12 flex flex-col md:col-span-6">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <div>
                  <div className="flex items-center gap-2 text-white">
                    <Hash className="h-4 w-4 text-violet-300" />
                    <span className="font-medium">{active.name}</span>
                  </div>
                  <div className="text-xs text-zinc-400">{active.topic}</div>
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {formatCompact(active.members)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {formatCompact(active.online)} online
                  </span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {channelMsgs.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-center">
                    <div>
                      <Megaphone className="mx-auto h-8 w-8 text-violet-300" />
                      <p className="mt-3 text-white">Be the first to say hi.</p>
                      <p className="text-sm text-zinc-400">
                        This channel is just getting started.
                      </p>
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-5">
                    {channelMsgs.map((m, i) => (
                      <motion.li
                        key={m.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="group flex items-start gap-3"
                      >
                        <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 ring-1 ring-white/10" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <span className="text-sm font-medium text-white">
                              {m.authorName}
                            </span>
                            <span className="text-[11px] text-zinc-500">
                              {timeAgo(m.createdAt)} ago
                            </span>
                            {m.pinned && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-200">
                                <Pin className="h-2.5 w-2.5" /> Pinned
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[14.5px] leading-relaxed text-zinc-200">
                            {m.content}
                          </p>
                          {m.reactions && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {m.reactions.map((r) => (
                                <span
                                  key={r.emoji}
                                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-xs"
                                >
                                  <span>{r.emoji}</span>
                                  <span className="text-zinc-300">{r.count}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t border-white/[0.06] p-3">
                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/70 p-2">
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <input
                    placeholder={`Message #${active.name}`}
                    className="flex-1 bg-transparent px-1 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <Smile className="h-4 w-4" />
                  </button>
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <Mic className="h-4 w-4" />
                  </button>
                  <button className="btn-primary text-xs">
                    <Send className="h-3.5 w-3.5" /> Send
                  </button>
                </div>
              </div>
            </section>

            {/* Members */}
            <aside className="col-span-12 hidden flex-col border-l border-white/[0.06] md:col-span-3 md:flex">
              <div className="border-b border-white/[0.06] px-4 py-3.5">
                <div className="font-display text-sm font-medium text-white">
                  Members · {formatCompact(active.online)} online
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {creators.map((c, i) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400" />
                      <span
                        className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-ink-850 ${
                          i % 2 === 0 ? "bg-emerald-400" : "bg-amber-400"
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm text-white">{c.name}</div>
                      <div className="truncate text-[11px] text-zinc-500">
                        @{c.handle}
                      </div>
                    </div>
                    {c.verified && <Badge tone="cyan">Verified</Badge>}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
