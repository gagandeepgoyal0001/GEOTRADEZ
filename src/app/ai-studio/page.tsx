"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ImagePlus, Film, Terminal, PenLine, Wand2,
  Mic, Box, Search, Languages, Globe, MessageSquare,
  Send, History, Settings2,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

type ToolId =
  | "ai-image" | "ai-video" | "ai-code" | "ai-write" | "ai-edit"
  | "ai-voice" | "ai-mockup" | "ai-research" | "ai-translate"
  | "ai-thumbnail" | "ai-site" | "ai-chat";

const tools: { id: ToolId; name: string; icon: React.ElementType; grad: string; badge?: string }[] = [
  { id: "ai-image",    name: "Image",      icon: ImagePlus,     grad: "from-violet-500 to-fuchsia-500", badge: "new" },
  { id: "ai-video",    name: "Video",      icon: Film,          grad: "from-rose-500 to-amber-400",     badge: "beta" },
  { id: "ai-code",     name: "Code",       icon: Terminal,      grad: "from-emerald-400 to-cyan-500" },
  { id: "ai-write",    name: "Write",      icon: PenLine,       grad: "from-cyan-400 to-violet-500" },
  { id: "ai-edit",     name: "Edit",       icon: Wand2,         grad: "from-fuchsia-500 to-violet-500" },
  { id: "ai-voice",    name: "Voice",      icon: Mic,           grad: "from-amber-400 to-rose-500",     badge: "pro" },
  { id: "ai-mockup",   name: "Mockup",     icon: Box,           grad: "from-violet-500 to-cyan-400" },
  { id: "ai-research", name: "Research",   icon: Search,        grad: "from-cyan-400 to-emerald-400" },
  { id: "ai-translate",name: "Translate",  icon: Languages,     grad: "from-blue-400 to-violet-500" },
  { id: "ai-thumbnail",name: "Thumbnail",  icon: Sparkles,      grad: "from-rose-500 to-fuchsia-500" },
  { id: "ai-site",     name: "Site",       icon: Globe,         grad: "from-emerald-400 to-violet-500", badge: "new" },
  { id: "ai-chat",     name: "Chat",       icon: MessageSquare, grad: "from-violet-500 to-fuchsia-500" },
];

export default function AIStudioPage() {
  const [active, setActive] = useState<ToolId>("ai-image");
  const [prompt, setPrompt] = useState("Futuristic glass shop, neon accents, cinematic light");

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="text-center">
          <span className="eyebrow">AI Studio</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-gradient">Your entire creative team —</span>
            <br />
            in one workspace.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            ChatGPT, Midjourney, Canva AI, Cursor, and Notion AI — fused into a
            single, beautifully designed studio.
          </p>
        </div>
      </section>

      {/* Studio shell */}
      <section className="mx-auto mt-12 max-w-7xl px-4 md:px-6">
        <GlassCard strong className="overflow-hidden">
          <div className="grid grid-cols-12">
            {/* Tool rail */}
            <aside className="col-span-12 border-b border-white/[0.06] p-2 md:col-span-2 md:border-b-0 md:border-r">
              <div className="grid grid-cols-6 gap-1 md:grid-cols-1">
                {tools.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActive(t.id)}
                    className={`group relative flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                      active === t.id
                        ? "bg-white/[0.07] text-white"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${t.grad}`}>
                      <t.icon className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="hidden md:inline">{t.name}</span>
                    {t.badge && (
                      <span className="ml-auto hidden rounded-full border border-white/10 bg-white/[0.06] px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-zinc-300 md:inline">
                        {t.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </aside>

            {/* Canvas */}
            <div className="col-span-12 md:col-span-7">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <div className="flex items-center gap-2 text-sm text-white">
                  {(() => {
                    const T = tools.find((t) => t.id === active)!;
                    return (
                      <>
                        <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${T.grad}`}>
                          <T.icon className="h-3.5 w-3.5 text-white" />
                        </span>
                        <span>{T.name} Studio</span>
                        {T.badge && <Badge tone="violet">{T.badge}</Badge>}
                      </>
                    );
                  })()}
                </div>
                <div className="flex items-center gap-1">
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <History className="h-4 w-4" />
                  </button>
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06]">
                    <Settings2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative min-h-[480px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ToolCanvas tool={active} />
                  </motion.div>
                </AnimatePresence>

                {/* Prompt bar */}
                <div className="border-t border-white/[0.06] p-3">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/70 p-2">
                    <Sparkles className="ml-2 h-4 w-4 text-violet-300" />
                    <input
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Describe what you want to create…"
                      className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                    <button className="btn-primary text-xs">
                      <Send className="h-3.5 w-3.5" /> Generate
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel */}
            <aside className="col-span-12 border-t border-white/[0.06] p-5 md:col-span-3 md:border-l md:border-t-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                Settings
              </p>

              <div className="mt-3 space-y-3">
                {[
                  ["Model",   "Crafting Table v3"],
                  ["Style",   "Cinematic"],
                  ["Aspect",  "16:9"],
                  ["Quality", "Pro"],
                  ["Seed",    "0429"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm">
                    <span className="text-zinc-400">{k}</span>
                    <span className="text-white">{v}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                Recent
              </p>
              <div className="mt-3 space-y-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                    <div
                      className="h-9 w-9 rounded-md ring-1 ring-white/10"
                      style={{
                        background:
                          "linear-gradient(135deg, #8b5cf6, #22d3ee)",
                        filter: `hue-rotate(${i * 40}deg)`,
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs text-white">Run #{1240 + i}</div>
                      <div className="truncate text-[11px] text-zinc-500">2 min ago</div>
                    </div>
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

// ─── Tool canvases ─────────────────────────────────────────────────────

function ToolCanvas({ tool }: { tool: ToolId }) {
  if (tool === "ai-image" || tool === "ai-thumbnail" || tool === "ai-mockup") {
    return (
      <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-3">
        {[
          "from-violet-500 to-cyan-400",
          "from-fuchsia-500 to-violet-500",
          "from-cyan-400 to-emerald-400",
          "from-amber-400 to-rose-500",
          "from-rose-400 to-violet-500",
          "from-emerald-400 to-cyan-400",
        ].map((g, i) => (
          <div
            key={i}
            className={`relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${g} ring-1 ring-white/10`}
          >
            <div className="absolute inset-0 bg-dots mix-blend-overlay opacity-30" />
            <div className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-lg bg-black/40 px-2 py-1 backdrop-blur">
              <span className="text-[10px] text-white">v{i + 1}</span>
              <span className="text-[10px] text-zinc-200">⌘ Save</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tool === "ai-video") {
    return (
      <div className="p-4">
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-xl ring-1 ring-white/10"
          style={{
            background:
              "radial-gradient(70% 60% at 30% 30%, rgba(251,113,133,0.6), transparent), radial-gradient(50% 50% at 80% 80%, rgba(245,158,11,0.5), transparent), #0a0b12",
          }}
        >
          <div className="absolute inset-0 bg-dots mix-blend-overlay opacity-30" />
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-black/50 px-4 py-3 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="text-xs text-white">Rendering · 28s of 30s</span>
            <div className="ml-3 h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[92%] bg-gradient-to-r from-rose-500 to-amber-400" />
            </div>
            <span className="text-xs text-zinc-300">1080p</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-video rounded-md bg-gradient-to-br from-rose-500 to-amber-400 ring-1 ring-white/10"
              style={{ filter: `hue-rotate(${i * 25}deg)` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (tool === "ai-code") {
    return (
      <pre className="m-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-ink-900/70 p-5 font-mono text-[12.5px] leading-relaxed">
        <code className="text-zinc-300">
{`// Crafting Table — Studio Code · Cursor-grade copilot
import { stripe } from "@/lib/stripe";

export async function createCheckout(priceId: string) {
  const session = await stripe.checkout.sessions.create({
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "payment",
    success_url: \`\${process.env.URL}/success?id={CHECKOUT_SESSION_ID}\`,
    cancel_url: \`\${process.env.URL}/cancel\`,
  });
  return session.url;
}
`}
        </code>
      </pre>
    );
  }

  if (tool === "ai-chat") {
    return (
      <div className="space-y-3 p-5">
        {[
          { who: "you", text: "Help me name a futuristic creator marketplace." },
          { who: "ai",  text: "Try: Crafting Table — strong, evocative, owns the &quot;builder&quot; metaphor. Other directions: Lumen, Ateliere, Workbench, Forge OS." },
          { who: "you", text: "Crafting Table. What should the tagline be?" },
          { who: "ai",  text: "Create. Sell. Discover. Build the Future. — Punchy, four-beat. Pairs well with a cinematic hero." },
        ].map((m, i) => (
          <div
            key={i}
            className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
              m.who === "you"
                ? "ml-auto bg-violet-500/15 text-zinc-100 ring-1 ring-violet-400/20"
                : "bg-white/[0.04] text-zinc-200 ring-1 ring-white/[0.06]"
            }`}
          >
            <span className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              {m.who === "you" ? "You" : "Studio Chat"}
            </span>
            {m.text}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-[480px] items-center justify-center">
      <div className="text-center">
        <Sparkles className="mx-auto h-8 w-8 text-violet-300" />
        <p className="mt-3 font-display text-lg text-white">
          Tool ready. Drop a prompt below.
        </p>
        <p className="mt-1 text-sm text-zinc-400">
          Outputs stream live and save to your library.
        </p>
      </div>
    </div>
  );
}
