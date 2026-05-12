"use client";

import { motion } from "framer-motion";
import { PlayCircle, Clock, Users, Star, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { courses } from "@/lib/data";
import { formatCompact } from "@/lib/utils";

const tracks = [
  { name: "Creator Business", count: 24 },
  { name: "AI Video",         count: 12 },
  { name: "Design Systems",   count: 18 },
  { name: "Code & SaaS",      count: 31 },
  { name: "Music Production", count: 9 },
  { name: "Branding",         count: 16 },
];

export default function LearnPage() {
  const featured = courses[0];

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="text-center">
          <span className="eyebrow">Learning Hub · Creator Academy</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            <span className="text-gradient">Learn the craft.</span>
            <br />
            Build the business.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Hands-on courses from creators earning a living on Crafting Table.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto mt-12 max-w-7xl px-4 md:px-6">
        <GlassCard strong className="overflow-hidden">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div
              className="relative aspect-[4/3] md:h-full md:aspect-auto"
              style={{ background: featured.cover }}
            >
              <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-black/40 backdrop-blur">
                  <PlayCircle className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="absolute left-4 top-4 flex gap-1.5">
                <Badge tone="violet">Featured</Badge>
                <Badge tone="emerald">Free</Badge>
              </div>
            </div>
            <div className="p-6 md:p-10">
              <div className="text-xs uppercase tracking-[0.18em] text-zinc-400">
                {featured.category}
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
                {featured.title}
              </h2>
              <p className="mt-3 text-zinc-400">
                A 4-hour, hands-on intro to selling your first digital product on
                Crafting Table — from research to launch.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-zinc-500" />
                  {featured.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-zinc-500" />
                  {formatCompact(featured.students)} learners
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {featured.rating}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-xs">
                  {featured.level}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button className="btn-primary">
                  <PlayCircle className="h-4 w-4" /> Start course
                </button>
                <button className="btn-ghost">
                  <Sparkles className="h-4 w-4" /> AI summary
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Tracks */}
      <section className="mx-auto mt-16 max-w-7xl px-4 md:px-6">
        <h2 className="font-display text-2xl font-semibold text-white">Learning tracks</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <GlassCard hover className="flex items-center justify-between p-5">
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-zinc-400">{t.count} courses</div>
                </div>
                <div className="rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 p-[1.5px]">
                  <div className="rounded-full bg-ink-900 px-3 py-1 text-xs text-white">
                    Browse →
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto mt-16 max-w-7xl px-4 md:px-6">
        <h2 className="font-display text-2xl font-semibold text-white">All courses</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <GlassCard hover className="overflow-hidden">
                <div className="relative aspect-[16/10]" style={{ background: c.cover }}>
                  <div className="absolute inset-0 bg-dots opacity-25 mix-blend-overlay" />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <Badge tone="violet">{c.level}</Badge>
                    {c.price === "Free" && <Badge tone="emerald">Free</Badge>}
                  </div>
                  <div className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-1 text-[11px] text-white backdrop-blur">
                    {c.duration}
                  </div>
                </div>
                <div className="space-y-1 p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    {c.category}
                  </div>
                  <div className="font-medium text-white">{c.title}</div>
                  <div className="text-xs text-zinc-400">By {c.instructor}</div>
                  <div className="mt-2 flex items-center justify-between text-xs text-zinc-300">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {c.rating} · {formatCompact(c.students)} students
                    </span>
                    <span className="font-medium text-white">
                      {c.price === "Free" ? "Free" : `$${c.price}`}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
