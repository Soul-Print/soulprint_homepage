import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}

export function GlassCard({
  children,
  className,
  strong = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        strong ? "glass-surface-strong" : "glass-surface",
        "rounded-[1.5rem] transition-colors duration-300",
        className
      )}
    >
      {children}
    </div>
  );
}
