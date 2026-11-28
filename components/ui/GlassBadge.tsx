import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassBadgeProps {
  children: ReactNode;
  className?: string;
  tone?: "default" | "accent" | "readable" | "teal";
}

export function GlassBadge({
  children,
  className,
  tone = "default",
}: GlassBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide",
        tone === "readable"
          ? "glass-chip-readable text-ink"
          : tone === "accent"
            ? "glass-pill border-accent/30 bg-accent/10 text-accent"
            : tone === "teal"
              ? "glass-pill border-accent-2/30 bg-accent-2/10 text-accent-2"
              : "glass-pill text-ink-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
