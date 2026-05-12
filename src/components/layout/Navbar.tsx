"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  ShoppingBag,
  Sparkles,
  Command,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/discover", label: "Discover" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/ai-studio", label: "AI Studio" },
  { href: "/community", label: "Community" },
  { href: "/store-builder", label: "Store Builder" },
  { href: "/learn", label: "Learn" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname?.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Search trigger (opens command palette) */}
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("ct:open-command"))
            }
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:bg-white/[0.07] md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search anything</span>
            <span className="ml-2 inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-[1px] font-mono text-[10px] text-zinc-300">
              <Command className="h-3 w-3" /> K
            </span>
          </button>

          <button
            aria-label="Notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.07]"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse-glow" />
          </button>
          <button
            aria-label="Cart"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.07] md:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>

          <Link
            href="/dashboard"
            className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-200 transition hover:bg-white/[0.07] md:inline-flex"
          >
            Dashboard
          </Link>

          <Link href="/ai-studio" className="btn-primary text-xs md:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Try AI Studio
          </Link>
        </div>
      </div>
    </header>
  );
}
