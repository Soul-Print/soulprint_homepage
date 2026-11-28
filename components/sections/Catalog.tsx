"use client";

import dynamic from "next/dynamic";
import { useState, type MouseEvent } from "react";
import { Eye, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import type { Category, MaterialKey } from "@/types";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { useModals } from "@/components/modals/ModalProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ModelFallback } from "@/components/three/ModelFallback";
import { cn } from "@/lib/utils";

const CategoryPreview3D = dynamic(
  () => import("@/components/three/CategoryPreview3D"),
  {
    ssr: false,
    loading: () => (
      <ModelFallback title="Preparing preview..." compact />
    ),
  }
);

function CatalogCard({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  const { openCategory } = useModals();
  const reducedMotion = useReducedMotionSafe();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const [selectedFinishId, setSelectedFinishId] = useState(
    category.finishes[0]?.id ?? ""
  );
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const activeFinish =
    category.finishes.find((f) => f.id === selectedFinishId) ??
    category.finishes[0];
  const materialKey: MaterialKey =
    activeFinish?.materialKey ?? "glossy-polymer";

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canHover || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={
          canHover && !reducedMotion
            ? {
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
            : undefined
        }
        className="glass-surface group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-4 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-accent/35 hover:shadow-[0_20px_50px_-14px_rgba(180,69,47,0.18)]"
      >
        {/* Subtle pointer light-sheen sweep */}
        {canHover && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.65), transparent 60%)`,
            }}
          />
        )}

        {/* 3D Preview Stage */}
        <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-b from-surface to-bg-alt">
          <CategoryPreview3D
            category={category}
            materialKey={materialKey}
            mode="card"
          />

          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
            <span className="glass-chip-readable rounded-full px-2.5 py-1 font-mono text-xs font-semibold text-accent">
              {category.number}
            </span>
            {category.badges[0] && (
              <span className="glass-chip-readable inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink">
                <Sparkles
                  className="h-3 w-3 text-highlight"
                  aria-hidden="true"
                />
                {category.badges[0]}
              </span>
            )}
          </div>
        </div>

        {/* Copy & Finish Chips */}
        <div className="relative mt-4 flex flex-1 flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h3 className="font-display text-xl font-semibold text-ink">
              {category.name}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {category.tagline}
            </p>
          </div>

          <div className="space-y-4">
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label={`${category.name} finishes`}
            >
              {category.finishes.map((finish) => {
                const isSelected = finish.id === activeFinish?.id;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => setSelectedFinishId(finish.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition",
                      isSelected
                        ? "border-accent bg-accent/12 text-accent font-semibold"
                        : "border-ink/10 bg-surface/70 text-ink-muted hover:bg-surface hover:text-ink"
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: finish.swatchColor }}
                      aria-hidden="true"
                    />
                    {finish.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openCategory(category)}
              className="glass-pill flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-surface"
            >
              <Eye className="h-4 w-4 text-accent" aria-hidden="true" />
              Quick Preview &amp; Specs
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Catalog() {
  return (
    <section id="catalog" className="relative bg-bg-alt py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="9-Category Print Catalog"
            title="Every keepsake, crafted to be touched and kept."
            description="Explore all nine custom photo print lines—inspect materials in 3D, switch finishes live, and see full studio specs before designing in the Soul Print app."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => (
            <CatalogCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
