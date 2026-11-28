"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  CheckCircle2,
  MapPin,
  Move3d,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/data/site";
import type { CategoryId } from "@/types";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { GlassCard } from "@/components/ui/GlassCard";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { ModelFallback } from "@/components/three/ModelFallback";
import { cn } from "@/lib/utils";

const HeroSceneInner = dynamic(
  () => import("@/components/three/HeroSceneInner"),
  {
    ssr: false,
    loading: () => (
      <ModelFallback
        title="Loading 3D Keepsake Studio"
        subtitle="Preparing interactive Soul Print showcase"
      />
    ),
  }
);

const HERO_FEATURED_IDS: readonly CategoryId[] = [
  "phone-cover",
  "mug-print",
  "teddy-bear-print",
  "pillow-print",
  "photo-frames",
] as const;

export function Hero() {
  const reducedMotion = useReducedMotionSafe();
  const [featuredId, setFeaturedId] = useState<CategoryId>("phone-cover");
  const [hasInteracted, setHasInteracted] = useState(false);

  const featuredCategory =
    CATEGORIES.find((c) => c.id === featuredId) ?? CATEGORIES[0]!;
  const featuredMaterial =
    featuredCategory.finishes[0]?.materialKey ?? "glossy-polymer";

  const heroProducts = HERO_FEATURED_IDS.map((id) =>
    CATEGORIES.find((c) => c.id === id)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy & App Download CTA */}
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.65 }}
          className="space-y-6 lg:col-span-6"
        >
          <GlassBadge tone="accent">
            <Truck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            All-India Delivery &amp; Local Pickup
          </GlassBadge>

          <div className="space-y-4">
            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Turn memories into things you can{" "}
              <span className="bg-gradient-to-r from-accent via-highlight to-accent-2 bg-clip-text text-transparent">
                hold.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Upload your favorite moments straight from your phone onto custom
              cases, magic mugs, cushions, plush keepsakes, and gallery frames.
              Pay seamlessly via UPI and choose instant Rayakottai studio pickup
              or doorstep delivery anywhere in India.
            </p>
          </div>

          {/* UPI & Fulfillment Trust Chips */}
          <div className="flex flex-wrap gap-2.5">
            <span className="glass-chip-readable inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
              <ShieldCheck
                className="h-4 w-4 text-accent-2"
                aria-hidden="true"
              />
              UPI Instant Pay (GPay, PhonePe, Paytm)
            </span>
            <span className="glass-chip-readable inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
              <MapPin
                className="h-4 w-4 text-highlight"
                aria-hidden="true"
              />
              Rayakottai Studio Pickup
            </span>
            <span className="glass-chip-readable inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink">
              <CheckCircle2
                className="h-4 w-4 text-accent"
                aria-hidden="true"
              />
              Ships Across India
            </span>
          </div>

          {/* App Store Download Area */}
          <div id="get-app" className="scroll-mt-28 space-y-3 pt-1">
            <StoreButtons />
            <p
              id="get-app-notice"
              className="text-xs leading-relaxed text-ink-muted sm:text-sm"
            >
              Free to design &amp; preview in the {SITE_CONFIG.brandName} mobile
              app • UPI payments • Pickup near Tata Electronics, Rayakottai Road
              or ship All-India.
            </p>
          </div>

          <div className="pt-1">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accent-hover"
            >
              <span>Browse all 9 custom print categories</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Interactive 3D Showcase */}
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{
            duration: reducedMotion ? 0.2 : 0.75,
            delay: reducedMotion ? 0 : 0.12,
          }}
          className="lg:col-span-6"
        >
          <GlassCard strong className="relative overflow-hidden p-3 sm:p-4">
            <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-b from-surface via-bg to-bg-alt sm:h-[430px]">
              <HeroSceneInner
                category={featuredCategory}
                materialKey={featuredMaterial}
                onInteract={() => setHasInteracted(true)}
              />

              {/* Top overlay badge */}
              <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="glass-chip-readable inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-ink">
                  <Sparkles
                    className="h-3.5 w-3.5 text-highlight"
                    aria-hidden="true"
                  />
                  <span>
                    {featuredCategory.number} • {featuredCategory.name}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    "glass-chip-readable inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-opacity duration-500",
                    hasInteracted ? "opacity-0" : "opacity-100"
                  )}
                >
                  <Move3d className="h-3.5 w-3.5 text-accent" />
                  Drag to rotate
                </div>
              </div>

              {/* Accessible non-3D caption */}
              <p className="sr-only">
                Interactive 3D showcase displaying {featuredCategory.name}:{" "}
                {featuredCategory.tagline}. Use the product selector chips below
                to switch featured keepsakes.
              </p>
            </div>

            {/* Featured Product Switcher Chips */}
            <div className="mt-3 space-y-2 px-1 pb-1">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="font-semibold tracking-wider uppercase">
                  Preview Keepsake in 3D
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  {featuredCategory.finishes[0]?.name} Finish
                </span>
              </div>
              <div
                role="tablist"
                aria-label="Featured 3D keepsake products"
                className="flex flex-wrap gap-2"
              >
                {heroProducts.map((item) => {
                  const isActive = item.id === featuredCategory.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFeaturedId(item.id)}
                      className={cn(
                        "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                        isActive
                          ? "border-accent bg-accent text-white shadow-sm"
                          : "border-ink/10 bg-surface/75 text-ink-muted hover:bg-surface hover:text-ink"
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
