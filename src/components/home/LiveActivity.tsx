"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart, Sparkles, UserPlus, Hammer } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const events = [
  { icon: ShoppingCart, color: "text-emerald-400", text: "Lyra sold Neon Brand System",         hint: "·  $89  · 3s ago" },
  { icon: Sparkles,     color: "text-violet-300",  text: "Ravi generated 12 cinematic shots",   hint: "·  AI Studio · 6s ago" },
  { icon: UserPlus,     color: "text-cyan-300",    text: "Noor verified her storefront",         hint: "·  12s ago" },
  { icon: ShoppingCart, color: "text-emerald-400", text: "Aurora SaaS Starter purchased",        hint: "·  $149 · 18s ago" },
  { icon: Hammer,       color: "text-amber-300",   text: "Kenji deployed a new store via AI",    hint: "·  store-builder · 22s ago" },
  { icon: Sparkles,     color: "text-fuchsia-300", text: "Echo released Lofi Loop Pack vol. 2",  hint: "·  $35 · 31s ago" },
  { icon: ShoppingCart, color: "text-emerald-400", text: "Cinematic Foley Pack — sold",          hint: "·  $59 · 47s ago" },
];

export function LiveActivity() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">Live · marketplace</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-4xl">
            The platform <span className="text-gradient">never sleeps.</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
            A real, breathing economy. Watch products sell, AI run, and creators
            ship — in real-time.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["Sales / day",   "$1.2M"],
              ["AI runs / hr",  "92K"],
              ["Active creators","184K"],
            ].map(([k, v]) => (
              <GlassCard key={k} className="p-4 text-center">
                <div className="font-display text-2xl font-semibold text-white">{v}</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-zinc-500">{k}</div>
              </GlassCard>
            ))}
          </div>
        </div>

        <GlassCard strong className="relative col-span-12 overflow-hidden lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm text-white">Live activity</span>
            </div>
            <span className="font-mono text-xs text-zinc-500">streaming · websocket</span>
          </div>

          <div className="relative h-[360px] overflow-hidden">
            <div className="absolute inset-0">
              <motion.ul
                initial={{ y: 0 }}
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="space-y-2 p-4"
              >
                {[...events, ...events].map((e, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3"
                  >
                    <e.icon className={`h-4 w-4 ${e.color}`} />
                    <span className="text-sm text-white">{e.text}</span>
                    <span className="ml-auto truncate font-mono text-xs text-zinc-500">{e.hint}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-ink-950 to-transparent" />
          </div>

          <div className="border-t border-white/[0.06] px-5 py-3 text-right">
            <a href="/community" className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white">
              Open community feed <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
