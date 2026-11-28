import { Box, Coffee, Frame, Gift, Heart, Key, Shirt, Smartphone, Sparkles } from "lucide-react";
import type { CategoryId } from "@/types";
import { THEME } from "@/lib/themeColors";
import { cn } from "@/lib/utils";

interface ModelFallbackProps {
  categoryId?: CategoryId;
  title: string;
  subtitle?: string;
  accentColor?: string;
  className?: string;
  compact?: boolean;
}

const CATEGORY_ICONS: Record<CategoryId, typeof Smartphone> = {
  "phone-cover": Smartphone,
  "mug-print": Coffee,
  "key-chain": Key,
  "water-bottle-print": Box,
  "t-shirt-print": Shirt,
  "pillow-print": Sparkles,
  "teddy-bear-print": Heart,
  "custom-gift-items-print": Gift,
  "photo-frames": Frame,
};

/**
 * Lightweight accessible fallback rendered while WebGL mounts, on low-power
 * mobile cards before interaction, or if WebGL context creation fails.
 */
export function ModelFallback({
  categoryId = "phone-cover",
  title,
  subtitle,
  accentColor = THEME.accent,
  className,
  compact = false,
}: ModelFallbackProps) {
  const Icon = CATEGORY_ICONS[categoryId];

  return (
    <div
      role="img"
      aria-label={`${title}${subtitle ? ` — ${subtitle}` : ""}`}
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-br from-surface via-bg to-bg-alt p-4 text-center",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-32 w-32 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className={cn(
          "relative flex items-center justify-center rounded-2xl border border-ink/8 bg-surface/85 shadow-sm",
          compact ? "h-14 w-14" : "h-20 w-20"
        )}
      >
        <Icon
          className={cn("text-ink", compact ? "h-7 w-7" : "h-10 w-10")}
          aria-hidden="true"
        />
      </div>
      {!compact && (
        <div className="relative mt-4 space-y-1">
          <p className="text-sm font-semibold text-ink">{title}</p>
          {subtitle && <p className="text-xs text-ink-muted">{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
