"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { creators } from "@/lib/data";
import { formatCompact, formatCurrency } from "@/lib/utils";
import { SectionHeader } from "./FeatureGrid";

export function FeaturedCreators() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <SectionHeader
        eyebrow="Featured creators"
        title={<>Real people. <span className="text-gradient">Real businesses.</span></>}
        sub="Crafting Table is built around creators. Here are a few of the makers earning a living on the platform right now."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {creators.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.04 }}
          >
            <GlassCard hover className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 p-[2px]">
                  <div className="h-full w-full rounded-[14px] bg-ink-900" />
                  <div className="absolute inset-1 rounded-xl bg-gradient-to-br from-violet-400/40 to-cyan-300/40" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate font-medium text-white">{c.name}</p>
                    {c.verified && (
                      <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    )}
                  </div>
                  <p className="text-xs text-zinc-400">@{c.handle}</p>
                  <p className="mt-1.5 text-sm text-zinc-300">{c.title}</p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] px-2 py-1 text-xs text-zinc-200">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {c.rating}
                  </div>
                </div>
              </div>

              <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                {c.bio}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <Badge key={s} tone="violet">{s}</Badge>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                <div>
                  <div className="text-zinc-400">Followers</div>
                  <div className="text-white">{formatCompact(c.followers)}</div>
                </div>
                <div>
                  <div className="text-zinc-400">Earnings</div>
                  <div className="text-white">{formatCurrency(c.earnings)}</div>
                </div>
                <Link
                  href="#"
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200 transition hover:bg-white/[0.08]"
                >
                  Follow
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
