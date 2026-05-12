import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Star, ShieldCheck, Download, Sparkles, MessageSquare,
  Heart, Share2, CheckCircle2, Globe, Zap, Award,
} from "lucide-react";
import { creatorById, productBySlug, products } from "@/lib/data";
import { formatCompact, formatCurrency } from "@/lib/utils";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = productBySlug(params.slug);
  if (!p) notFound();
  const c = creatorById(p!.creatorId);
  const related = products.filter((x) => x.id !== p!.id && x.category === p!.category).slice(0, 4);

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pt-12 md:grid-cols-12 md:px-6 md:pt-16">
        {/* Cover gallery */}
        <div className="md:col-span-7">
          <GlassCard strong className="overflow-hidden">
            <div className="relative aspect-[16/10]" style={{ background: p!.cover }}>
              <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                {p!.trending && <Badge tone="amber">Trending</Badge>}
                {p!.aiGenerated && <Badge tone="violet">AI Generated</Badge>}
                {p!.featured && <Badge tone="cyan">Featured</Badge>}
              </div>
              <div className="absolute right-4 top-4 flex gap-2">
                <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
                  <Heart className="h-4 w-4" />
                </button>
                <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlassCard>

          <div className="mt-3 grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-xl ring-1 ring-white/10"
                style={{ background: p!.cover, filter: `hue-rotate(${i * 30}deg)` }}
              />
            ))}
          </div>

          {/* Description */}
          <div className="mt-10 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">About this product</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">
                {p!.tagline}. Crafted by a verified Crafting Table creator and trusted by{" "}
                {formatCompact(p!.sales)} buyers. Includes lifetime updates, premium support,
                and license for commercial use.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Download,   t: "Instant download",      d: "Delivered the moment you check out." },
                { icon: ShieldCheck,t: "Escrow-protected",      d: "Funds released only when you&apos;re happy." },
                { icon: Sparkles,   t: "AI-enhanced",           d: "Generate variations inside AI Studio." },
                { icon: Globe,      t: "Commercial license",    d: "Use in client work and your own products." },
                { icon: Zap,        t: "Edge-delivered",        d: "Files served from the closest CDN node." },
                { icon: Award,      t: "30-day guarantee",      d: "Full refund. No questions asked." },
              ].map((b) => (
                <GlassCard key={b.t} className="p-4">
                  <b.icon className="h-4 w-4 text-violet-300" />
                  <div className="mt-2 text-sm text-white">{b.t}</div>
                  <div className="text-xs text-zinc-400">{b.d}</div>
                </GlassCard>
              ))}
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-white">
                  Reviews · {formatCompact(p!.reviews)}
                </h3>
                <div className="inline-flex items-center gap-2 text-sm text-zinc-300">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-white">{p!.rating}</span>
                  <span className="text-zinc-500">/ 5.0</span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { n: "Sarah K.",    t: "Genuinely the best one I&apos;ve bought. Saved me 40 hours." },
                  { n: "Marco V.",    t: "Stunning. Updated within minutes after I left a feature request." },
                  { n: "Aisha O.",    t: "Premium quality. Worth 3× the price." },
                ].map((r) => (
                  <GlassCard key={r.n} className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                      <span className="text-sm text-white">{r.n}</span>
                      <span className="ml-auto inline-flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, k) => (
                          <Star key={k} className="h-3 w-3 fill-amber-400" />
                        ))}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-zinc-300">{r.t}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Buy panel */}
        <aside className="md:col-span-5">
          <div className="sticky top-24 space-y-4">
            <GlassCard strong className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 capitalize">
                  {p!.kind}
                </span>
                <span>·</span>
                <span className="capitalize">{p!.category.replace("-", " ")}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
                {p!.title}
              </h1>
              <p className="mt-2 text-zinc-400">{p!.tagline}</p>

              <div className="mt-5 flex items-end gap-3">
                <span className="font-display text-4xl font-semibold text-white">
                  {formatCurrency(p!.price)}
                </span>
                {p!.compareAt && (
                  <span className="text-base text-zinc-500 line-through">
                    {formatCurrency(p!.compareAt)}
                  </span>
                )}
                {p!.kind === "subscription" && <span className="pb-1.5 text-zinc-400">/month</span>}
              </div>

              <div className="mt-6 grid gap-2">
                <button className="btn-primary py-3 text-sm">
                  <Sparkles className="h-4 w-4" />
                  {p!.kind === "service" ? "Hire creator" :
                   p!.kind === "subscription" ? "Subscribe" :
                   "Buy now — instant access"}
                </button>
                <button className="btn-ghost py-3 text-sm">
                  <MessageSquare className="h-4 w-4" /> Message {c.name.split(" ")[0]}
                </button>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                  <div>
                    <div className="flex items-center gap-1 text-sm text-white">
                      {c.name}
                      {c.verified && <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />}
                    </div>
                    <div className="text-xs text-zinc-400">@{c.handle} · {c.title}</div>
                  </div>
                </div>
                <Link
                  href="#"
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-200 hover:bg-white/[0.1]"
                >
                  View store
                </Link>
              </div>
            </GlassCard>

            <GlassCard className="p-5 text-sm">
              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" /> AI summary
              </div>
              <p className="text-zinc-300">
                Buyers love this for its premium polish and how fast it ships
                production-ready output. Most cite it saved them ~30 hours of work
                and helped close their first paying client.
              </p>
            </GlassCard>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="mx-auto mt-20 max-w-7xl px-4 md:px-6">
        <h3 className="font-display text-xl font-semibold text-white">More like this</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((rp) => (
            <Link key={rp.id} href={`/marketplace/${rp.slug}`}>
              <GlassCard hover className="overflow-hidden">
                <div className="relative aspect-[4/3]" style={{ background: rp.cover }}>
                  <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
                </div>
                <div className="space-y-1 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-white">{rp.title}</p>
                    <p className="text-sm text-white">{formatCurrency(rp.price)}</p>
                  </div>
                  <p className="line-clamp-1 text-xs text-zinc-400">{rp.tagline}</p>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
