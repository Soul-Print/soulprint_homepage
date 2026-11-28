"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Package,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import {
  EXPLORER_MATERIAL_ORDER,
  MATERIAL_PROFILES,
} from "@/data/materials";
import { PHONE_BRAND_GROUPS } from "@/data/phoneModels";
import type { MaterialKey } from "@/types";
import { useModals } from "@/components/modals/ModalProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const MaterialSphere3D = dynamic(
  () => import("@/components/three/MaterialSphere3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-ink/8 bg-bg text-xs text-ink-muted">
        Loading material preview...
      </div>
    ),
  }
);

const PILLARS = [
  {
    title: "Color-Accurate Printing",
    description:
      "Calibrated sublimation and UV profiles preserve warm skin tones, crisp highlights, and deep shadows across paper, ceramic, fabric, and polymer.",
    icon: Palette,
    color: "text-accent",
  },
  {
    title: "Durable Studio Finishes",
    description:
      "Protective clearcoats, heat-cured dyes, and optical acrylic/glass layers stand up to daily pocket wear, sipping, and display lighting.",
    icon: ShieldCheck,
    color: "text-highlight", // icon-only; not used for body text
  },
  {
    title: "Human Quality Checks",
    description:
      "Every print is inspected at our Rayakottai Road studio for alignment, camera cutout fit, and dust-free clarity before packing.",
    icon: Award,
    color: "text-accent-2",
  },
  {
    title: "Gift-Ready Packaging",
    description:
      "Cushioned foam sleeves and sturdy outer boxes protect fragile ceramic mugs and photo frames on local handovers and All-India courier routes.",
    icon: Package,
    color: "text-highlight",
  },
] as const;

export function Craftsmanship() {
  const { openPolicy } = useModals();
  const [activeMaterial, setActiveMaterial] =
    useState<MaterialKey>("glossy-ceramic");
  const [phoneQuery, setPhoneQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");

  const profile = MATERIAL_PROFILES[activeMaterial];

  const filteredBrandGroups = useMemo(() => {
    const query = phoneQuery.trim().toLowerCase();
    return PHONE_BRAND_GROUPS.filter(
      (group) => selectedBrand === "All" || group.brand === selectedBrand
    )
      .map((group) => {
        if (!query) return group;
        const brandMatches = group.brand.toLowerCase().includes(query);
        const matchingModels = brandMatches
          ? group.models
          : group.models.filter((m) => m.toLowerCase().includes(query));
        return { ...group, models: matchingModels };
      })
      .filter((group) => group.models.length > 0);
  }, [phoneQuery, selectedBrand]);

  const totalMatchingModels = useMemo(
    () =>
      filteredBrandGroups.reduce((acc, g) => acc + g.models.length, 0),
    [filteredBrandGroups]
  );

  return (
    <section id="craftsmanship" className="relative bg-bg-alt py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Craftsmanship & Materials"
            title="Built to feel as thoughtful in the hand as the memory itself."
            description="Inspect how light interacts with every Soul Print substrate, compare material care specs, and check supported smartphone models."
          />
        </Reveal>

        {/* (a) Craftsmanship Pillars */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.07}>
                <GlassCard className="h-full p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-ink/8 bg-white/80 shadow-xs">
                    <Icon className={`h-5 w-5 ${pillar.color}`} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        {/* (b) Material & Finish Spec Explorer */}
        <Reveal>
          <GlassCard strong className="p-5 sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Interactive Material Explorer
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    Explore Surface Physics &amp; Finishes
                  </h3>
                </div>
                <p className="text-xs text-ink-muted sm:text-sm">
                  Tap a material to inspect its real-time 3D light response and
                  care specifications.
                </p>
              </div>

              {/* Segmented Tabs */}
              <div
                role="tablist"
                aria-label="Material finishes"
                className="flex flex-wrap gap-2"
              >
                {EXPLORER_MATERIAL_ORDER.map((key) => {
                  const item = MATERIAL_PROFILES[key];
                  const isActive = key === activeMaterial;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMaterial(key)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm",
                        isActive
                          ? "border-accent bg-accent text-white shadow-sm"
                          : "border-ink/10 bg-surface/75 text-ink-muted hover:bg-surface hover:text-ink"
                      )}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ background: item.swatchGradient }}
                        aria-hidden="true"
                      />
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Active Material Showcase */}
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="relative h-64 overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-b from-surface to-bg-alt sm:h-72">
                    <MaterialSphere3D materialKey={activeMaterial} />
                    <div className="glass-chip-readable pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-medium text-ink">
                      {profile.groupLabel}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <h4 className="font-display text-2xl font-semibold text-ink">
                      {profile.name}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-ink-muted">
                      Tactile feel: {profile.surfaceFeel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {profile.summary}
                    </p>
                  </div>

                  <dl className="grid gap-2.5 sm:grid-cols-3">
                    {profile.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-ink/8 bg-surface/75 p-3.5"
                      >
                        <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-accent-2"
                            aria-hidden="true"
                          />
                          {spec.label}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed font-medium text-ink sm:text-sm">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </GlassCard>
        </Reveal>

        {/* (c) Supported Phone Models Finder */}
        <Reveal>
          <GlassCard className="p-5 sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-accent-2 uppercase">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    Phone Cover Mould Finder
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    Supported Phone Models in India
                  </h3>
                  <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
                    Search popular Apple, Samsung, OnePlus, Xiaomi, Vivo,
                    Realme, Nothing, Pixel, and Motorola models. Representative
                    list—verify live stock against our studio mould inventory
                    in the app or message us.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openPolicy("contact")}
                  className="glass-pill shrink-0 cursor-pointer self-start rounded-full px-4 py-2 text-xs font-semibold text-accent transition hover:bg-surface hover:text-accent-hover lg:self-auto"
                >
                  Don&apos;t see your phone? Ask us
                </button>
              </div>

              {/* Search & Brand Filter Bar */}
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:max-w-sm">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <label htmlFor="phone-model-search" className="sr-only">
                    Search phone model or brand
                  </label>
                  <input
                    id="phone-model-search"
                    type="search"
                    value={phoneQuery}
                    onChange={(e) => setPhoneQuery(e.target.value)}
                    placeholder="Search e.g. iPhone 15, Nord 4, S24..."
                    className="w-full rounded-full border border-ink/12 bg-surface/85 py-2.5 pr-10 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  {phoneQuery && (
                    <button
                      type="button"
                      onClick={() => setPhoneQuery("")}
                      aria-label="Clear search query"
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-ink-muted hover:bg-ink/5 hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {["All", ...PHONE_BRAND_GROUPS.map((g) => g.brand)].map(
                    (brand) => {
                      const active = selectedBrand === brand;
                      return (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => setSelectedBrand(brand)}
                          aria-pressed={active}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition",
                            active
                              ? "border-accent-2 bg-accent-2 text-white"
                              : "border-ink/10 bg-surface/70 text-ink-muted hover:bg-surface hover:text-ink"
                          )}
                        >
                          {brand}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Results */}
              {totalMatchingModels > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredBrandGroups.map((group) => (
                    <div
                      key={group.brand}
                      className="rounded-2xl border border-ink/8 bg-white/65 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-ink">
                          {group.brand}
                        </h4>
                        <span className="font-mono text-xs text-ink-muted">
                          {group.models.length}
                        </span>
                      </div>
                      <ul className="flex flex-wrap gap-1.5">
                        {group.models.map((model) => (
                          <li
                            key={model}
                            className="glass-chip-readable rounded-full px-2.5 py-1 text-xs text-ink"
                          >
                            {model}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-ink/8 bg-surface/75 p-8 text-center">
                  <p className="text-base font-semibold text-ink">
                    No matching models for &ldquo;{phoneQuery}&rdquo;
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    New smartphone moulds arrive regularly at our studio. Reach
                    out and we&apos;ll confirm availability for your device.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPhoneQuery("");
                        setSelectedBrand("All");
                      }}
                      className="glass-pill cursor-pointer rounded-full px-4 py-2 text-xs font-semibold text-ink hover:bg-surface"
                    >
                      Reset filters
                    </button>
                    <button
                      type="button"
                      onClick={() => openPolicy("contact")}
                      className="cursor-pointer rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
                    >
                      Don&apos;t see your phone? Ask us
                    </button>
                  </div>
                </div>
              )}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
