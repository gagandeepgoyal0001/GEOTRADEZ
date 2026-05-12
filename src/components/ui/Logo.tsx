import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Crafting Table"
    >
      <span
        className="relative inline-flex items-center justify-center rounded-xl"
        style={{ width: size + 12, height: size + 12 }}
      >
        <span
          className="absolute inset-0 rounded-xl opacity-90 blur-[6px] transition-opacity group-hover:opacity-100"
          style={{
            background:
              "conic-gradient(from 200deg, #8b5cf6, #22d3ee, #d946ef, #8b5cf6)",
          }}
        />
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className="relative"
          aria-hidden
        >
          <defs>
            <linearGradient id="ct-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
          <path
            d="M4 7h16M5 7v3.5a7 7 0 0 0 14 0V7M9 21l3-7 3 7M8 21h8"
            stroke="url(#ct-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[15px] font-semibold tracking-tight text-white">
        Crafting<span className="text-zinc-400"> </span>Table
      </span>
    </Link>
  );
}
