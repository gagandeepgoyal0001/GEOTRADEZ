"use client";

import { motion } from "framer-motion";
import { Sparkles, ImagePlus, Film, Code2, Mic, Wand2 } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "./FeatureGrid";

const tools = [
  { name: "Image Studio", icon: ImagePlus, grad: "from-violet-500 to-fuchsia-500", line: "“cinematic glass shop, neon, soft light”" },
  { name: "Video Lab",    icon: Film,      grad: "from-rose-500 to-amber-400",     line: "“30s product reveal, slow dolly”" },
  { name: "Code Copilot", icon: Code2,     grad: "from-emerald-400 to-cyan-500",   line: "“build a Stripe checkout in Next.js”" },
  { name: "Voice Studio", icon: Mic,       grad: "from-amber-400 to-rose-500",     line: "“warm, mid-30s, narrator”" },
  { name: "Photo Editor", icon: Wand2,     grad: "from-fuchsia-500 to-violet-500", line: "“remove bg, relight, upscale 4×”" },
];

export function AIShowcase() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <SectionHeader
        eyebrow="AI Studio"
        title={<>Every creative superpower,<br /><span className="text-gradient">in one workspace.</span></>}
        sub="ChatGPT × Midjourney × Canva AI × Cursor × Notion AI — engineered into a unified studio designed for shipping."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-12">
        {/* Big preview */}
        <GlassCard strong className="relative col-span-12 overflow-hidden lg:col-span-7">
          <div
            className="relative h-[420px]"
            style={{
              background:
                "radial-gradient(80% 60% at 30% 30%, rgba(139,92,246,0.55), transparent), radial-gradient(60% 50% at 80% 80%, rgba(34,211,238,0.45), transparent), radial-gradient(40% 35% at 60% 20%, rgba(217,70,239,0.4), transparent), #0a0b12",
            }}
          >
            <div className="absolute inset-0 bg-dots opacity-40" />

            {/* Prompt bar */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute left-6 right-6 top-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/70 p-2 backdrop-blur-xl"
            >
              <Sparkles className="ml-2 h-4 w-4 text-violet-300" />
              <span className="text-sm text-zinc-300">
                <span className="text-zinc-500">Prompt</span>{" "}
                — futuristic creator studio, glass UI, neon accents{" "}
                <span className="text-violet-300">--style cinematic</span>
              </span>
              <span className="ml-auto rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-3 py-1 text-xs text-white shadow-glow-sm">
                Generate
              </span>
            </motion.div>

            {/* Generated grid */}
            <div className="absolute inset-x-6 bottom-6 grid grid-cols-4 gap-3">
              {[
                "from-violet-500 to-cyan-400",
                "from-fuchsia-500 to-violet-500",
                "from-cyan-400 to-emerald-400",
                "from-amber-400 to-rose-500",
              ].map((g, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br ${g} ring-1 ring-white/15`}
                >
                  <div className="absolute inset-0 bg-dots mix-blend-overlay opacity-30" />
                  <div className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-lg bg-black/40 px-2 py-1 backdrop-blur">
                    <span className="text-[10px] text-white">v{i + 1}</span>
                    <span className="text-[10px] text-zinc-200">⌘ Save</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Tool list */}
        <div className="col-span-12 grid grid-cols-1 gap-3 lg:col-span-5">
          {tools.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard hover className="flex items-center gap-4 p-4">
                <div className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${t.grad} shadow-glow-sm`}>
                  <t.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-white">{t.name}</span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-300">
                      Live
                    </span>
                  </div>
                  <div className="truncate font-mono text-xs text-zinc-400">
                    {t.line}
                  </div>
                </div>
                <span className="font-mono text-xs text-zinc-500">⌘K</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
