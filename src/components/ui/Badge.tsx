import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Tone = "default" | "violet" | "cyan" | "emerald" | "rose" | "amber";

const tones: Record<Tone, string> = {
  default: "bg-white/10 text-zinc-100 border-white/10",
  violet:  "bg-violet-500/15 text-violet-200 border-violet-400/20",
  cyan:    "bg-cyan-500/15 text-cyan-200 border-cyan-400/20",
  emerald: "bg-emerald-500/15 text-emerald-200 border-emerald-400/20",
  rose:    "bg-rose-500/15 text-rose-200 border-rose-400/20",
  amber:   "bg-amber-500/15 text-amber-200 border-amber-400/20",
};

type Props = HTMLAttributes<HTMLSpanElement> & { tone?: Tone };

export function Badge({ tone = "default", className, ...rest }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-wide",
        tones[tone],
        className
      )}
      {...rest}
    />
  );
}
