"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Sparkles, Star, Flame, ShoppingCart } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { categories, creatorById, products } from "@/lib/data";
import { formatCompact, formatCurrency } from "@/lib/utils";

const sorts = ["Trending", "Newest", "Top Rated", "Best Selling", "Price: Low → High"];

export default function MarketplacePage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [kind, setKind] = useState<string>("all");
  const [sort, setSort] = useState("Trending");

  const filtered = useMemo(() => {
    let list = [...products];
    if (q) {
      const Q = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(Q) ||
          p.tagline.toLowerCase().includes(Q) ||
          p.tags.some((t) => t.toLowerCase().includes(Q))
      );
    }
    if (category) list = list.filter((p) => p.category === category);
    if (kind !== "all") list = list.filter((p) => p.kind === kind);

    switch (sort) {
      case "Newest":             list.sort((a, b) => b.id.localeCompare(a.id)); break;
      case "Top Rated":          list.sort((a, b) => b.rating - a.rating); break;
      case "Best Selling":       list.sort((a, b) => b.sales - a.sales); break;
      case "Price: Low → High":  list.sort((a, b) => a.price - b.price); break;
      default:                   list.sort((a, b) => Number(b.trending ?? 0) - Number(a.trending ?? 0));
    }
    return list;
  }, [q, category, kind, sort]);

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        {/* Header */}
        <div className="text-center">
          <span className="eyebrow">Marketplace</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-gradient">Discover, buy & hire</span> — anything a creator can ship.
          </h1>
        </div>

        {/* AI search */}
        <div className="mx-auto mt-10 max-w-2xl">
          <GlassCard strong className="border-conic flex items-center gap-3 p-3">
            <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ask AI: ‘futuristic Figma kit under $80’ or ‘cinematic AI video for product launch’…"
              className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
            />
            <button className="btn-primary text-xs">
              <Search className="h-3.5 w-3.5" /> Search
            </button>
          </GlassCard>
        </div>

        {/* Categories */}
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategory(null)}
            className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition ${
              !category
                ? "border-violet-300/40 bg-violet-500/15 text-white"
                : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id === category ? null : c.id)}
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition ${
                c.id === category
                  ? "border-violet-300/40 bg-violet-500/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.07]"
              }`}
            >
              {c.name}
              <span className="ml-1.5 text-[10px] text-zinc-500">
                {formatCompact(c.count)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="mx-auto mt-10 grid max-w-7xl gap-6 px-4 md:grid-cols-12 md:px-6">
        <aside className="md:col-span-3">
          <GlassCard className="sticky top-24 p-4">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </div>

            <Section title="Type">
              {["all", "digital", "physical", "service", "subscription"].map((k) => (
                <label key={k} className="flex cursor-pointer items-center gap-2 py-1 text-sm text-zinc-300 hover:text-white">
                  <input
                    type="radio"
                    name="kind"
                    checked={kind === k}
                    onChange={() => setKind(k)}
                    className="h-3.5 w-3.5 accent-violet-500"
                  />
                  <span className="capitalize">{k}</span>
                </label>
              ))}
            </Section>

            <Section title="Price">
              <div className="space-y-2">
                {["Under $25", "$25 – $100", "$100 – $500", "$500+"].map((p) => (
                  <label key={p} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300 hover:text-white">
                    <input type="checkbox" className="h-3.5 w-3.5 accent-violet-500" />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </Section>

            <Section title="Rating">
              <div className="space-y-2">
                {[5, 4, 3].map((r) => (
                  <label key={r} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300 hover:text-white">
                    <input type="checkbox" className="h-3.5 w-3.5 accent-violet-500" />
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {r}+
                    </span>
                  </label>
                ))}
              </div>
            </Section>

            <Section title="Tags">
              <div className="flex flex-wrap gap-1.5">
                {["AI", "Figma", "Next.js", "Loops", "Mockups", "3D", "Branding"].map((t) => (
                  <span key={t} className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300 hover:bg-white/[0.07]">
                    {t}
                  </span>
                ))}
              </div>
            </Section>
          </GlassCard>
        </aside>

        <div className="md:col-span-9">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-zinc-400">
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
              >
                {sorts.map((s) => (
                  <option key={s} value={s} className="bg-ink-900">
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => {
              const c = creatorById(p.creatorId);
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: Math.min(i * 0.02, 0.4) }}
                >
                  <Link href={`/marketplace/${p.slug}`}>
                    <GlassCard hover className="overflow-hidden">
                      <div
                        className="relative aspect-[4/3] w-full"
                        style={{ background: p.cover }}
                      >
                        <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
                        <div className="absolute left-3 top-3 flex gap-1.5">
                          {p.trending && <Badge tone="amber"><Flame className="h-3 w-3" />Hot</Badge>}
                          {p.aiGenerated && <Badge tone="violet">AI</Badge>}
                        </div>
                        <div className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur opacity-0 transition group-hover:opacity-100">
                          <ShoppingCart className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="space-y-2 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[15px] font-medium text-white">{p.title}</p>
                          <p className="text-sm font-medium text-white">
                            {formatCurrency(p.price)}
                            {p.kind === "subscription" && (
                              <span className="text-zinc-500">/mo</span>
                            )}
                          </p>
                        </div>
                        <p className="line-clamp-1 text-xs text-zinc-400">{p.tagline}</p>
                        <div className="flex items-center justify-between pt-1.5 text-xs text-zinc-400">
                          <span className="inline-flex items-center gap-1">
                            <span className="h-5 w-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                            @{c.handle}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {p.rating} ({formatCompact(p.reviews)})
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-16 text-center text-zinc-400">
              No products match — try removing a filter or asking AI to suggest something.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-white/[0.06] pt-4 first:border-t-0 first:pt-0">
      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">{title}</p>
      {children}
    </div>
  );
}
