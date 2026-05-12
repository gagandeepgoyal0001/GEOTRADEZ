"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24">
      <AuroraBackground />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-zinc-300 backdrop-blur"
        >
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          v1.0 · 184,300 creators online now
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-5xl text-center font-display text-[44px] font-semibold leading-[1.05] tracking-tight md:text-[80px]"
        >
          <span className="text-gradient">Create. Sell.</span>
          <br className="hidden md:block" />
          <span className="text-white">Discover. </span>
          <span className="text-gradient">Build the Future.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          Crafting Table is the world&apos;s first AI-powered creator marketplace —
          combining ecommerce, creativity, collaboration, and intelligent tools
          into one ecosystem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href="/dashboard" className="btn-primary px-6 py-3 text-sm md:text-base">
            <Sparkles className="h-4 w-4" />
            Start creating — free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/ai-studio" className="btn-ghost px-5 py-3 text-sm md:text-base">
            <Play className="h-4 w-4" />
            Watch the AI Studio demo
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-3 text-center text-xs text-zinc-500"
        >
          No credit card · 9 AI tools included · Cancel anytime
        </motion.div>

        {/* Floating visual */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="glass-strong relative aspect-[16/9] overflow-hidden p-2 md:p-3">
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 truncate text-[11px] font-mono text-zinc-500">
          studio.craftingtable.io / ai-image · prompt: &quot;futuristic glass shop, neon, soft light&quot;
        </span>
      </div>

      <div className="relative grid h-full grid-cols-12 gap-2 rounded-xl bg-ink-900/60 p-2">
        {/* Left rail */}
        <div className="col-span-2 hidden flex-col gap-1.5 rounded-lg bg-ink-850/80 p-2 md:flex">
          {["Image", "Video", "Code", "Write", "Edit", "Voice", "Mockup", "Chat"].map((t, i) => (
            <div
              key={t}
              className={`rounded-md px-2 py-1.5 text-[11px] ${
                i === 0
                  ? "bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/30"
                  : "text-zinc-400 hover:bg-white/[0.04]"
              }`}
            >
              {t}
            </div>
          ))}
        </div>

        {/* Canvas */}
        <div className="relative col-span-12 overflow-hidden rounded-lg md:col-span-7">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 60% at 50% 30%, rgba(139,92,246,0.5), transparent), radial-gradient(50% 40% at 80% 80%, rgba(34,211,238,0.4), transparent), radial-gradient(40% 35% at 20% 80%, rgba(217,70,239,0.35), transparent), #0a0b12",
            }}
          />
          {/* Generated thumbnails */}
          <div className="relative grid h-full grid-cols-3 gap-2 p-3">
            {[
              "from-violet-500 to-cyan-400",
              "from-fuchsia-500 to-violet-500",
              "from-cyan-400 to-emerald-400",
              "from-amber-400 to-rose-500",
              "from-rose-400 to-violet-500",
              "from-emerald-400 to-cyan-400",
            ].map((g, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.06 }}
                className={`relative overflow-hidden rounded-md bg-gradient-to-br ${g} ring-1 ring-white/10`}
              >
                <div className="absolute inset-0 mix-blend-overlay bg-dots opacity-30" />
                {i === 0 && (
                  <div className="absolute left-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white backdrop-blur">
                    Selected
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="col-span-12 flex flex-col gap-2 rounded-lg bg-ink-850/80 p-3 md:col-span-3">
          <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Prompt</div>
          <div className="rounded-md bg-ink-900/80 p-2 font-mono text-[11px] leading-relaxed text-zinc-200">
            futuristic glass shop, neon
            <br />
            accents, soft cinematic light,
            <br />
            <span className="text-violet-300">--ar 16:9 --style pro</span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
            {[
              ["Style", "Cinematic"],
              ["Aspect", "16:9"],
              ["Quality", "Pro"],
              ["Seed", "0429"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md bg-ink-900/70 p-1.5">
                <div className="text-zinc-500">{k}</div>
                <div className="text-white">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-3 py-1.5 text-[11px] font-medium text-white shadow-glow-sm">
            <Sparkles className="h-3 w-3" /> Generate (4)
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 bottom-12 hidden rounded-2xl border border-white/10 bg-ink-900/80 px-4 py-3 backdrop-blur md:block"
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
          <div>
            <div className="text-xs text-white">Lyra just sold</div>
            <div className="text-[11px] text-zinc-400">Neon Brand System · $89</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-16 hidden rounded-2xl border border-white/10 bg-ink-900/80 px-4 py-3 backdrop-blur md:block"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-violet-300" />
          <div>
            <div className="text-xs text-white">12,492 AI images</div>
            <div className="text-[11px] text-zinc-400">generated in the last hour</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
