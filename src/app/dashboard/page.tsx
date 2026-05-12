"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, TrendingUp, Wallet, Eye, Sparkles, Bell,
  Package, BarChart3, Users, Heart, Plus, MoreHorizontal,
  Download, Zap,
} from "lucide-react";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { products, creatorById } from "@/lib/data";
import { formatCompact, formatCurrency } from "@/lib/utils";

const tabs = ["Overview", "Products", "Orders", "Analytics", "Wallet", "AI Studio"];

export default function DashboardPage() {
  const [tab, setTab] = useState("Overview");

  return (
    <div className="relative">
      <AuroraBackground />

      <section className="mx-auto max-w-7xl px-4 pt-12 md:px-6 md:pt-20">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Creator dashboard</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Welcome back, <span className="text-gradient">Lyra.</span>
            </h1>
            <p className="mt-3 max-w-xl text-zinc-400">
              Your storefront is on fire — sales up 38% this week.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost text-sm">
              <Bell className="h-4 w-4" /> Notifications · 12
            </button>
            <button className="btn-primary text-sm">
              <Plus className="h-4 w-4" /> New product
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="no-scrollbar mt-8 flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.06] bg-white/[0.03] p-1 text-sm">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 transition ${
                tab === t ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab === t && (
                <motion.span
                  layoutId="dash-tab"
                  className="absolute inset-0 rounded-full bg-white/[0.07]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="mx-auto mt-8 grid max-w-7xl gap-4 px-4 md:grid-cols-4 md:px-6">
        {[
          { icon: Wallet,    label: "Earnings (30d)",    value: "$48,920", delta: "+38.2%", color: "from-violet-500 to-fuchsia-500", trend: "up" as const },
          { icon: Package,   label: "Orders",            value: "1,284",   delta: "+22.4%", color: "from-cyan-400 to-violet-500",    trend: "up" as const },
          { icon: Eye,       label: "Storefront views",  value: "92,140",  delta: "+11.7%", color: "from-emerald-400 to-cyan-500",   trend: "up" as const },
          { icon: Heart,     label: "Followers",         value: "184.3K",  delta: "+5.4%",  color: "from-rose-500 to-amber-400",     trend: "up" as const },
        ].map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${k.color} shadow-glow-sm`}>
                  <k.icon className="h-4 w-4 text-white" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-200 ring-1 ring-emerald-400/30">
                  <TrendingUp className="h-3 w-3" /> {k.delta}
                </span>
              </div>
              <div className="mt-4 font-display text-2xl font-semibold text-white">{k.value}</div>
              <div className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {k.label}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </section>

      {/* Chart + activity */}
      <section className="mx-auto mt-6 grid max-w-7xl gap-4 px-4 md:grid-cols-12 md:px-6">
        <GlassCard className="md:col-span-8">
          <div className="flex items-center justify-between p-5">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Earnings · Last 30 days</div>
              <div className="mt-1.5 font-display text-2xl font-semibold text-white">$48,920.00</div>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-[11px]">
              {["7d", "30d", "90d", "1y"].map((p, i) => (
                <button
                  key={p}
                  className={`rounded-full px-2.5 py-1 transition ${
                    i === 1 ? "bg-white/[0.1] text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <Chart />
        </GlassCard>

        <GlassCard className="md:col-span-4">
          <div className="border-b border-white/[0.06] p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Recent activity</div>
          </div>
          <ul className="space-y-3 p-5">
            {[
              { i: Package,  t: "Aurora SaaS Starter sold",  s: "+ $149.00", a: "2m ago", c: "text-emerald-400" },
              { i: Sparkles, t: "Generated 12 AI mockups",   s: "AI Studio", a: "9m ago", c: "text-violet-300" },
              { i: Users,    t: "@kenji.codes followed you", s: "",          a: "14m ago", c: "text-cyan-300" },
              { i: Package,  t: "Neon Brand System sold",    s: "+ $89.00",  a: "22m ago", c: "text-emerald-400" },
              { i: Wallet,   t: "Payout to bank · $12,400",  s: "Cleared",   a: "1h ago",  c: "text-amber-300" },
              { i: Heart,    t: "Featured on Discover",      s: "",          a: "2h ago",  c: "text-rose-300" },
            ].map((e, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className={`inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.05] ${e.c}`}>
                  <e.i className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-white">{e.t}</div>
                  <div className="truncate text-[11px] text-zinc-500">{e.a}</div>
                </div>
                <span className="text-xs text-zinc-300">{e.s}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      {/* Products + Wallet */}
      <section className="mx-auto mt-6 grid max-w-7xl gap-4 px-4 md:grid-cols-12 md:px-6">
        <GlassCard className="md:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.06] p-5">
            <div className="text-sm font-medium text-white">Top products</div>
            <button className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
              All products <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {products.slice(0, 5).map((p) => {
              const c = creatorById(p.creatorId);
              return (
                <div key={p.id} className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-sm">
                  <div
                    className="col-span-2 aspect-[4/3] rounded-md ring-1 ring-white/10 sm:col-span-1"
                    style={{ background: p.cover }}
                  />
                  <div className="col-span-7 min-w-0 sm:col-span-6">
                    <div className="truncate text-white">{p.title}</div>
                    <div className="truncate text-[11px] text-zinc-500">@{c.handle} · {p.kind}</div>
                  </div>
                  <div className="col-span-3 text-right text-zinc-400 sm:col-span-2">
                    {formatCompact(p.sales)} sold
                  </div>
                  <div className="col-span-12 text-right text-white sm:col-span-2">
                    {formatCurrency(p.price * p.sales)}
                  </div>
                  <button className="hidden h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06] sm:col-span-1 sm:inline-flex">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="md:col-span-5">
          <div className="border-b border-white/[0.06] p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Wallet</div>
            <div className="mt-2 font-display text-3xl font-semibold text-white">
              $12,840.<span className="text-zinc-500">22</span>
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              Available · Next payout in 2 days
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 p-5">
            <button className="btn-primary text-xs">
              <Download className="h-3.5 w-3.5" /> Withdraw
            </button>
            <button className="btn-ghost text-xs">
              <Zap className="h-3.5 w-3.5" /> Auto-payout
            </button>
          </div>
          <div className="border-t border-white/[0.06] p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">AI usage</div>
            <div className="mt-3 space-y-2">
              {[
                ["Image", 64],
                ["Video", 22],
                ["Code", 88],
                ["Voice", 41],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">{k}</span>
                    <span className="text-zinc-500">{v}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      style={{ width: `${v}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Verification banner */}
      <section className="mx-auto mt-6 max-w-7xl px-4 md:px-6">
        <GlassCard className="flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400">
              <BarChart3 className="h-4 w-4 text-white" />
            </span>
            <div>
              <div className="flex items-center gap-2 text-white">
                <span className="text-sm font-medium">Unlock Pro Analytics</span>
                <Badge tone="violet">Pro</Badge>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-zinc-400">
                Cohort analytics, retention curves, AI-powered insights, and one-click
                experiments — designed to grow your storefront 2-3× faster.
              </p>
            </div>
          </div>
          <button className="btn-primary text-sm">
            Upgrade to Pro <ArrowUpRight className="h-4 w-4" />
          </button>
        </GlassCard>
      </section>
    </div>
  );
}

// Simple SVG sparkline-style area chart for the dashboard.
function Chart() {
  const points = [12, 18, 14, 22, 20, 28, 24, 32, 30, 36, 28, 38, 42, 44, 38, 48, 52, 46, 56, 60];
  const width = 800;
  const height = 220;
  const max = Math.max(...points);
  const step = width / (points.length - 1);

  const path = points
    .map((p, i) => {
      const x = i * step;
      const y = height - (p / max) * (height - 30) - 10;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  const area = `${path} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="px-2 pb-5">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-56 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ct-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ct-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#ct-area)" />
        <path d={path} fill="none" stroke="url(#ct-line)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => {
          const x = i * step;
          const y = height - (p / max) * (height - 30) - 10;
          return (
            <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 4 : 0} fill="#fff" />
          );
        })}
      </svg>
    </div>
  );
}
