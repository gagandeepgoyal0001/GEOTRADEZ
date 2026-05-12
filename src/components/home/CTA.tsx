"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function CTA() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <GlassCard strong className="relative overflow-hidden p-10 text-center md:p-20">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, rgba(139,92,246,0.45) 0%, rgba(34,211,238,0.18) 40%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-40 mix-blend-overlay bg-dots"
        />

        <span className="eyebrow">Welcome to the Crafting Table</span>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
          The future of online business
          <br />
          <span className="text-gradient">starts at your table.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-zinc-400">
          Join 184,300+ creators, businesses, and dreamers building what comes next —
          with AI, ecommerce, and community fused into one.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/dashboard" className="btn-primary px-6 py-3 text-base">
            <Sparkles className="h-4 w-4" />
            Claim your storefront
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/marketplace" className="btn-ghost px-5 py-3 text-base">
            Browse the marketplace
          </Link>
        </div>
      </GlassCard>
    </section>
  );
}
