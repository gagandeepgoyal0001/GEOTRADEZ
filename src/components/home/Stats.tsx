"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const stats = [
  { value: "184K+",   label: "Active creators" },
  { value: "$1.2M",   label: "Daily transactions" },
  { value: "92K /hr", label: "AI generations" },
  { value: "96",      label: "Languages supported" },
  { value: "12 ms",   label: "Edge response time" },
  { value: "99.99%",  label: "Uptime SLA" },
];

export function Stats() {
  return (
    <section className="relative mx-auto mt-32 max-w-7xl px-4 md:px-6">
      <GlassCard strong className="relative overflow-hidden p-10 md:p-14">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, rgba(139,92,246,0.30) 0%, transparent 65%)",
          }}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="text-center"
            >
              <div className="font-display text-3xl font-semibold leading-none text-white md:text-4xl">
                <span className="text-gradient-static">{s.value}</span>
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
