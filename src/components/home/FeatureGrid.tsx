"use client";

import { motion } from "framer-motion";
import {
  Sparkles, ShoppingBag, Compass, Hammer, Users, BookOpen,
  Wallet, Globe2, ShieldCheck, Languages, Zap, BarChart3,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const features = [
  { icon: Sparkles,    title: "AI Studio, built-in",    desc: "Image, video, code, voice, mockups, research — one workspace.", grad: "from-violet-500 to-fuchsia-500" },
  { icon: ShoppingBag, title: "Marketplace, evolved",  desc: "Smart AI search, auctions, subscriptions, escrow checkout.",     grad: "from-cyan-400 to-violet-500" },
  { icon: Compass,     title: "Pinterest-grade discover", desc: "Infinite, AI-curated visual feed for every interest.",        grad: "from-fuchsia-500 to-rose-500" },
  { icon: Hammer,      title: "Drag-and-drop store builder", desc: "Describe a shop, get a deployable storefront.",            grad: "from-emerald-400 to-cyan-500" },
  { icon: Users,       title: "Global community",      desc: "Channels, voice, video, events, networking — Discord-grade.",   grad: "from-amber-400 to-rose-500" },
  { icon: BookOpen,    title: "Learn from the best",   desc: "Courses, tutorials and a Creator Academy.",                      grad: "from-blue-400 to-cyan-400" },
  { icon: Wallet,      title: "Wallet & payouts",      desc: "Multi-currency, instant payouts, escrow, subscriptions.",        grad: "from-rose-400 to-amber-400" },
  { icon: Globe2,      title: "Built for the world",   desc: "Multi-language, AI-translation, regional pricing.",              grad: "from-violet-500 to-cyan-400" },
  { icon: ShieldCheck, title: "Verified & secure",     desc: "Creator verification, KYC, fraud-AI, encrypted DMs.",            grad: "from-emerald-400 to-violet-500" },
  { icon: Languages,   title: "Translate everything",  desc: "Listings, docs, chats — in 96 languages instantly.",             grad: "from-blue-500 to-violet-500" },
  { icon: Zap,         title: "Built to scale",        desc: "Edge-deployed, PWA, real-time, ready for millions.",             grad: "from-amber-400 to-fuchsia-500" },
  { icon: BarChart3,   title: "Pro-grade analytics",   desc: "Cohort, retention, funnels, AI insights — for creators.",        grad: "from-cyan-400 to-emerald-400" },
];

export function FeatureGrid() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <SectionHeader
        eyebrow="One platform. Everything."
        title={<>An entire <span className="text-gradient">creator ecosystem</span><br/>in a single, beautiful product.</>}
        sub="Shopify × Amazon × Pinterest × Fiverr × Gumroad × Etsy × Discord × Canva AI × ChatGPT — reimagined as one cinematic experience."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.03 }}
          >
            <GlassCard hover className="group relative h-full p-5">
              <div
                className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${f.grad} shadow-glow-sm`}
              >
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-[15px] font-medium text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                {f.desc}
              </p>
              <span className="pointer-events-none absolute inset-x-4 bottom-3 h-px scale-x-0 bg-gradient-to-r from-transparent via-violet-400/40 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-zinc-400">{sub}</p>}
    </div>
  );
}
