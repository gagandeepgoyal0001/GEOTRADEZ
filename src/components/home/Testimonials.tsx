"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Star } from "lucide-react";
import { SectionHeader } from "./FeatureGrid";

const reviews = [
  {
    name: "Lyra Okafor",
    role: "AI artist · @lyra.studio",
    text: "I went from $0 to $40k in 3 months. The AI Studio + marketplace combo is unfair — I sell while I sleep, and ship 5x faster.",
  },
  {
    name: "Kenji Park",
    role: "Founder · Aurora Starter",
    text: "Crafting Table replaced Gumroad, my landing page, my Discord, and half my AI tools. My MRR doubled the week I migrated.",
  },
  {
    name: "Noor Al-Sayed",
    role: "Product designer",
    text: "Most beautiful platform I&apos;ve ever used. The discover feed alone is worth signing up. Feels like the real future of the internet.",
  },
  {
    name: "Ravi Mehta",
    role: "AI motion director",
    text: "Sora-class generations + a real client marketplace + escrow payments? This is what creators have wanted for ten years.",
  },
];

export function Testimonials() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <SectionHeader
        eyebrow="Loved by creators"
        title={<>The platform creators say <span className="text-gradient">finally gets it.</span></>}
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard className="p-6">
              <div className="mb-3 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-zinc-200">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                <div>
                  <div className="text-sm text-white">{r.name}</div>
                  <div className="text-xs text-zinc-400">{r.role}</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
