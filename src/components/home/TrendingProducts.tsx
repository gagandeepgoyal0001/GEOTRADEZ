"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Flame, ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { products, creatorById } from "@/lib/data";
import { formatCompact, formatCurrency } from "@/lib/utils";
import { SectionHeader } from "./FeatureGrid";

export function TrendingProducts() {
  const top = products.slice(0, 8);

  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          align="left"
          eyebrow="Trending now"
          title={<>The drops <span className="text-gradient">creators are loving</span> this week.</>}
          sub="Live, AI-curated. Updated every minute from real marketplace activity."
        />
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/[0.07]"
        >
          Browse marketplace <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {top.map((p, i) => {
          const c = creatorById(p.creatorId);
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.04 }}
            >
              <Link href={`/marketplace/${p.slug}`}>
                <GlassCard hover className="overflow-hidden">
                  <div
                    className="relative aspect-[4/3] w-full"
                    style={{ background: p.cover }}
                  >
                    <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
                    <div className="absolute left-3 top-3 flex gap-1.5">
                      {p.trending && (
                        <Badge tone="amber">
                          <Flame className="h-3 w-3" />
                          Trending
                        </Badge>
                      )}
                      {p.aiGenerated && <Badge tone="violet">AI</Badge>}
                      {p.kind === "service" && <Badge tone="cyan">Service</Badge>}
                      {p.kind === "subscription" && <Badge tone="emerald">Subscription</Badge>}
                    </div>
                    <div className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 text-[11px] text-white backdrop-blur">
                      {formatCompact(p.sales)} sold
                    </div>

                    {/* Hover content overlay */}
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  <div className="space-y-2 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[15px] font-medium text-white">
                        {p.title}
                      </p>
                      <p className="text-sm font-medium text-white">
                        {formatCurrency(p.price)}
                      </p>
                    </div>
                    <p className="line-clamp-1 text-xs text-zinc-400">
                      {p.tagline}
                    </p>
                    <div className="flex items-center justify-between pt-1.5 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                        @{c.handle}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {p.rating}
                        <span className="text-zinc-500">({formatCompact(p.reviews)})</span>
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
