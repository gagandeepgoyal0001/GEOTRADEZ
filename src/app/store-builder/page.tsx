"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutTemplate, Type, Image as ImageIcon, ShoppingBag, Zap,
  Sparkles, Eye, Save, Smartphone, Monitor, Tablet, Plus, GripVertical,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

type BlockId = "hero" | "products" | "features" | "testimonial" | "cta" | "footer";

const blockMeta: { id: BlockId; name: string; icon: React.ElementType; grad: string }[] = [
  { id: "hero",        name: "Hero",         icon: LayoutTemplate, grad: "from-violet-500 to-fuchsia-500" },
  { id: "products",    name: "Products",     icon: ShoppingBag,    grad: "from-cyan-400 to-violet-500" },
  { id: "features",    name: "Features",     icon: Zap,            grad: "from-emerald-400 to-cyan-500" },
  { id: "testimonial", name: "Testimonial",  icon: Type,           grad: "from-fuchsia-500 to-rose-500" },
  { id: "cta",         name: "CTA",          icon: Sparkles,       grad: "from-amber-400 to-rose-500" },
  { id: "footer",      name: "Footer",       icon: ImageIcon,      grad: "from-blue-500 to-violet-500" },
];

const themes = [
  { id: "aurora",  name: "Aurora",  grad: "from-violet-500 to-cyan-400" },
  { id: "neon",    name: "Neon",    grad: "from-fuchsia-500 to-violet-500" },
  { id: "mint",    name: "Mint",    grad: "from-emerald-400 to-cyan-500" },
  { id: "sunset",  name: "Sunset",  grad: "from-amber-400 to-rose-500" },
  { id: "midnight",name: "Midnight",grad: "from-indigo-700 to-violet-500" },
];

export default function StoreBuilderPage() {
  const [blocks, setBlocks] = useState<BlockId[]>(["hero", "products", "features", "testimonial", "cta"]);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [theme, setTheme] = useState(themes[0].id);

  const addBlock = (id: BlockId) => setBlocks((b) => [...b, id]);
  const removeBlock = (i: number) => setBlocks((b) => b.filter((_, j) => j !== i));

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Store Builder</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Describe a shop. <span className="text-gradient">Get a deployable site.</span>
            </h1>
            <p className="mt-3 max-w-xl text-zinc-400">
              Drag-and-drop. AI-generated. SEO-optimized. Connected to your
              storefront, payments and analytics by default.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost text-sm">
              <Eye className="h-4 w-4" /> Preview
            </button>
            <button className="btn-primary text-sm">
              <Save className="h-4 w-4" /> Publish
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4 md:px-6">
        <GlassCard strong className="overflow-hidden">
          <div className="grid grid-cols-12">
            {/* Left rail — blocks */}
            <aside className="col-span-12 border-b border-white/[0.06] p-4 md:col-span-3 md:border-b-0 md:border-r">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                Blocks
              </div>
              <div className="grid grid-cols-3 gap-2 md:grid-cols-1">
                {blockMeta.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => addBlock(b.id)}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-left text-sm transition hover:bg-white/[0.06]"
                  >
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${b.grad}`}>
                      <b.icon className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="hidden flex-1 text-zinc-200 md:inline">{b.name}</span>
                    <Plus className="ml-auto hidden h-3.5 w-3.5 text-zinc-500 group-hover:text-white md:block" />
                  </button>
                ))}
              </div>

              <div className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                Themes
              </div>
              <div className="mt-2 grid grid-cols-5 gap-2 md:grid-cols-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`relative aspect-square overflow-hidden rounded-xl ring-1 transition ${
                      theme === t.id
                        ? "ring-2 ring-violet-400/60"
                        : "ring-white/10 hover:ring-white/20"
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${t.grad}`} />
                    <span className="absolute inset-x-1 bottom-1 rounded-md bg-black/40 py-0.5 text-center text-[10px] text-white backdrop-blur">
                      {t.name}
                    </span>
                  </button>
                ))}
              </div>

              <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/10 p-3 text-sm text-violet-100 transition hover:bg-violet-500/20">
                <Sparkles className="h-4 w-4" /> Generate site with AI
              </button>
            </aside>

            {/* Canvas */}
            <div className="col-span-12 md:col-span-9">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
                <div className="text-xs text-zinc-400">aurora-shop.craftingtable.io</div>
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
                  {([
                    ["desktop", Monitor],
                    ["tablet", Tablet],
                    ["mobile", Smartphone],
                  ] as const).map(([k, I]) => (
                    <button
                      key={k}
                      onClick={() => setDevice(k)}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition ${
                        device === k ? "bg-white/[0.1] text-white" : "hover:text-white"
                      }`}
                    >
                      <I className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-ink-900/30 p-6">
                <div
                  className={`mx-auto rounded-2xl border border-white/[0.08] bg-ink-950 transition-all ${
                    device === "desktop" ? "max-w-full" :
                    device === "tablet"  ? "max-w-2xl"  :
                                            "max-w-sm"
                  }`}
                >
                  <div className="space-y-3 p-3">
                    <AnimatePresence>
                      {blocks.map((b, i) => (
                        <motion.div
                          key={`${b}-${i}`}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="group relative"
                        >
                          <button
                            onClick={() => removeBlock(i)}
                            className="absolute -left-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-ink-900 text-zinc-400 opacity-0 transition group-hover:opacity-100"
                            aria-label="Remove"
                          >
                            ×
                          </button>
                          <span className="absolute -left-3 top-3 mt-7 inline-flex h-6 w-6 cursor-grab items-center justify-center rounded-md text-zinc-500 opacity-0 transition group-hover:opacity-100">
                            <GripVertical className="h-3.5 w-3.5" />
                          </span>
                          <BlockPreview id={b} themeId={theme} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

function BlockPreview({ id, themeId }: { id: BlockId; themeId: string }) {
  const t = themes.find((x) => x.id === themeId)!;

  if (id === "hero") {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${t.grad} p-10`}>
        <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
        <Badge tone="default" className="bg-white/15 text-white">New collection</Badge>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
          Aurora Shop · Designed for the future.
        </h2>
        <p className="mt-2 max-w-md text-white/80">
          AI-curated digital products from world-class creators. Buy, hire, ship.
        </p>
        <div className="mt-5 inline-flex rounded-full bg-black/30 px-4 py-2 text-sm text-white backdrop-blur">
          Shop the drop →
        </div>
      </div>
    );
  }

  if (id === "products") {
    return (
      <div className="rounded-xl border border-white/[0.06] p-5">
        <div className="mb-3 text-sm text-white">Featured products</div>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br ${t.grad}`} style={{ filter: `hue-rotate(${i * 30}deg)` }}>
              <div className="absolute inset-x-2 bottom-2 rounded-md bg-black/40 px-2 py-1 text-[10px] text-white backdrop-blur">
                Product {i} — $89
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "features") {
    return (
      <div className="rounded-xl border border-white/[0.06] p-5">
        <div className="mb-3 text-sm text-white">What you get</div>
        <div className="grid grid-cols-3 gap-3 text-xs text-zinc-300">
          {["Instant download","Lifetime updates","Premium support"].map((f) => (
            <div key={f} className="rounded-lg bg-white/[0.03] p-3">{f}</div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "testimonial") {
    return (
      <div className="rounded-xl border border-white/[0.06] p-5 text-sm text-zinc-200">
        “Best storefront I&apos;ve ever shopped from. Felt like a magazine.”
        <div className="mt-2 text-xs text-zinc-500">— Maya, designer</div>
      </div>
    );
  }

  if (id === "cta") {
    return (
      <div className={`rounded-xl bg-gradient-to-r ${t.grad} p-5 text-center`}>
        <div className="text-sm font-medium text-white">Want this for your brand?</div>
        <div className="mt-2 inline-flex rounded-full bg-black/30 px-4 py-1.5 text-xs text-white backdrop-blur">
          Hire creator →
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/[0.06] p-4 text-center text-[11px] text-zinc-500">
      © Aurora Shop · Powered by Crafting Table
    </div>
  );
}
