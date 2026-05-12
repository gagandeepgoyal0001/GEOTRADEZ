"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Bookmark, Filter } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { products, creators, creatorById } from "@/lib/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

const tags = [
  "For You", "AI Art", "Templates", "3D", "Code", "Music",
  "Branding", "Photography", "Fashion", "Mockups", "Cinematic", "Lo-fi",
];

// Programmatic, varied tile heights to create the masonry feel.
const heights = [220, 320, 280, 360, 240, 300, 380, 260, 340, 290, 230, 350];

export default function DiscoverPage() {
  const [active, setActive] = useState("For You");

  // Build a much larger feed by recombining products across categories
  const feed = useMemo(() => {
    const out = [];
    for (let i = 0; i < 36; i++) {
      const p = products[i % products.length];
      out.push({
        ...p,
        id: `${p.id}-d${i}`,
        h: heights[i % heights.length],
      });
    }
    return out;
  }, []);

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pb-12 pt-12 md:px-6 md:pt-20">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Discover</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
              <span className="text-gradient">Infinite inspiration,</span>
              <br />
              tuned to you.
            </h1>
            <p className="mt-4 max-w-xl text-base text-zinc-400">
              An AI-curated visual feed pulling from millions of products, creators,
              and storefronts on Crafting Table.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/[0.07]">
              <Filter className="h-4 w-4" /> Filters
            </button>
            <button className="btn-primary text-sm">
              <Sparkles className="h-4 w-4" /> Tune feed
            </button>
          </div>
        </div>

        {/* Tag rail */}
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition ${
                active === t
                  ? "border-violet-300/40 bg-violet-500/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Pin grid */}
        <div className="masonry mt-10">
          {feed.map((p, i) => {
            const c = creatorById(p.creatorId);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(i * 0.015, 0.5) }}
              >
                <GlassCard hover className="group overflow-hidden">
                  <div
                    className="relative w-full"
                    style={{ height: p.h, background: p.cover }}
                  >
                    <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
                    <div className="absolute left-3 top-3 flex gap-1.5">
                      {p.aiGenerated && <Badge tone="violet">AI</Badge>}
                      {p.kind === "service" && <Badge tone="cyan">Service</Badge>}
                      {p.kind === "physical" && <Badge tone="amber">Physical</Badge>}
                    </div>
                    <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition group-hover:opacity-100">
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
                        <Heart className="h-4 w-4" />
                      </button>
                      <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3">
                      <p className="line-clamp-1 text-sm font-medium text-white">
                        {p.title}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-300">
                        <span>@{c.handle}</span>
                        <span>${p.price}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="btn-ghost">Load more inspiration</button>
        </div>
      </section>
    </div>
  );
}
