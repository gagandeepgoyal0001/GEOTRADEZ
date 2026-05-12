import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "outline" | "subtle";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  ghost: "btn-ghost",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent text-zinc-100 transition hover:bg-white/[0.05]",
  subtle:
    "inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.06] text-zinc-100 transition hover:bg-white/[0.1]",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", className, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(variants[variant], sizes[size], "font-medium", className)}
      {...rest}
    />
  );
});
