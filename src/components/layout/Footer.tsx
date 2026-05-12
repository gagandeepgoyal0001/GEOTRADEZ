import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Github, Twitter, Linkedin, Youtube } from "lucide-react";

const groups: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { href: "/discover", label: "Discover" },
      { href: "/marketplace", label: "Marketplace" },
      { href: "/ai-studio", label: "AI Studio" },
      { href: "/community", label: "Community" },
      { href: "/store-builder", label: "Store Builder" },
      { href: "/learn", label: "Learning Hub" },
    ],
  },
  {
    title: "Creators",
    links: [
      { href: "/dashboard", label: "Creator Dashboard" },
      { href: "/dashboard?tab=products", label: "Sell a Product" },
      { href: "/dashboard?tab=services", label: "Offer a Service" },
      { href: "/dashboard?tab=wallet", label: "Wallet & Payouts" },
      { href: "/learn", label: "Creator Academy" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "#", label: "About" },
      { href: "#", label: "Careers" },
      { href: "#", label: "Press" },
      { href: "#", label: "Brand Kit" },
      { href: "#", label: "Contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "#", label: "Help Center" },
      { href: "#", label: "Developers / API" },
      { href: "#", label: "Status" },
      { href: "#", label: "Changelog" },
      { href: "#", label: "Privacy & Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo size={28} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Crafting Table is the world&apos;s first AI-powered creator
              marketplace combining ecommerce, creativity, collaboration, and
              intelligent tools into one ecosystem.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Github, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.07]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-8 md:grid-cols-4">
            {groups.map((g) => (
              <div key={g.title}>
                <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300">
                  {g.title}
                </h4>
                <ul className="space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Crafting Table. Crafted for creators, everywhere.</p>
          <p className="font-mono uppercase tracking-[0.22em]">
            Create. Sell. Discover. Build the Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
