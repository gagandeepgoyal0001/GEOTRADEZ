import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
  hover?: boolean;
};

export function GlassCard({
  className,
  strong = false,
  hover = false,
  children,
  ...rest
}: Props) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass",
        hover && "lift",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
