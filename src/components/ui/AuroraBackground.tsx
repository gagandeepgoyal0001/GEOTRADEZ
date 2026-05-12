"use client";

import { motion } from "framer-motion";

/**
 * AuroraBackground — the cinematic backdrop used on hero sections and
 * across major page headers. Layered radial gradients animate slowly to
 * create the "alive" feeling of premium SaaS pages (Linear, Stripe).
 */
export function AuroraBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
      aria-hidden
    >
      {/* Grid */}
      <div className="absolute inset-0 bg-dots opacity-40" />
      <div className="absolute inset-0 bg-grid-fade" />

      {/* Aurora blobs */}
      <motion.div
        className="absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(139,92,246,0.55), transparent)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -left-20 h-[500px] w-[700px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34,211,238,0.4), transparent)",
        }}
        animate={{ x: [0, 40, 0], y: [0, -20, 0], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-20 top-32 h-[420px] w-[600px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(217,70,239,0.32), transparent)",
        }}
        animate={{ x: [0, -30, 0], y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
