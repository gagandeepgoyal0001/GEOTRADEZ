"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Search, Sparkles, ShoppingBag, Compass, Hammer, BookOpen,
  Users, MessageSquare, LayoutDashboard, ImagePlus, Film, Code2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Item = {
  id: string;
  label: string;
  hint: string;
  href: string;
  icon: React.ElementType;
  group: "Navigate" | "AI Studio" | "Actions";
};

const items: Item[] = [
  { id: "n1", label: "Home",          hint: "/",              href: "/",             icon: Sparkles,         group: "Navigate" },
  { id: "n2", label: "Discover",      hint: "Pinterest-style feed", href: "/discover",     icon: Compass,    group: "Navigate" },
  { id: "n3", label: "Marketplace",   hint: "Browse & buy",   href: "/marketplace",  icon: ShoppingBag,      group: "Navigate" },
  { id: "n4", label: "AI Studio",     hint: "All AI tools",   href: "/ai-studio",    icon: Sparkles,         group: "Navigate" },
  { id: "n5", label: "Community",     hint: "Channels & DMs", href: "/community",    icon: Users,            group: "Navigate" },
  { id: "n6", label: "Messages",      hint: "Real-time chat", href: "/messages",     icon: MessageSquare,    group: "Navigate" },
  { id: "n7", label: "Store Builder", hint: "Drag-and-drop",  href: "/store-builder",icon: Hammer,           group: "Navigate" },
  { id: "n8", label: "Learning Hub",  hint: "Courses & guides",href: "/learn",        icon: BookOpen,         group: "Navigate" },
  { id: "n9", label: "Dashboard",     hint: "Earnings & analytics", href: "/dashboard", icon: LayoutDashboard, group: "Navigate" },

  { id: "a1", label: "Generate AI Image", hint: "From a prompt", href: "/ai-studio?tool=ai-image", icon: ImagePlus, group: "AI Studio" },
  { id: "a2", label: "Generate AI Video", hint: "Sora-class",    href: "/ai-studio?tool=ai-video", icon: Film,      group: "AI Studio" },
  { id: "a3", label: "Code Copilot",      hint: "Cursor-grade",  href: "/ai-studio?tool=ai-code",  icon: Code2,     group: "AI Studio" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("ct:open-command", onCustom as EventListener);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ct:open-command", onCustom as EventListener);
    };
  }, []);

  const filtered = items.filter((i) =>
    (i.label + " " + i.hint).toLowerCase().includes(q.toLowerCase())
  );
  const groups = filtered.reduce<Record<string, Item[]>>((acc, it) => {
    acc[it.group] ??= [];
    acc[it.group].push(it);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: 10, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 10, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong w-full max-w-xl overflow-hidden border-conic"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                autoFocus
                placeholder="Search Crafting Table — products, creators, AI tools…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-[420px] overflow-y-auto p-2">
              {Object.keys(groups).length === 0 && (
                <p className="px-4 py-12 text-center text-sm text-zinc-500">
                  No matches. Try &quot;ai&quot;, &quot;store&quot;, or &quot;dashboard&quot;.
                </p>
              )}
              {Object.entries(groups).map(([g, list]) => (
                <div key={g} className="mb-2">
                  <p className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                    {g}
                  </p>
                  <ul>
                    {list.map((it) => (
                      <li key={it.id}>
                        <button
                          onClick={() => {
                            router.push(it.href);
                            setOpen(false);
                          }}
                          className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.05]"
                        >
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] text-zinc-300 group-hover:text-white">
                            <it.icon className="h-4 w-4" />
                          </span>
                          <span className="flex-1">
                            <span className="block text-sm text-white">{it.label}</span>
                            <span className="block text-xs text-zinc-500">{it.hint}</span>
                          </span>
                          <span className="text-[10px] text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100">
                            ↵
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
