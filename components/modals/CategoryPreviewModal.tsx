"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import * as THREE from "three";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ImagePlus,
  Layers,
  Move3d,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Smartphone,
} from "lucide-react";
import type { Category, MaterialKey } from "@/types";
import { exportObjectToGLB } from "@/lib/exportGLB";
import { GlassModal } from "@/components/ui/GlassModal";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { ModelFallback } from "@/components/three/ModelFallback";
import { cn } from "@/lib/utils";

const CategoryPreview3D = dynamic(
  () => import("@/components/three/CategoryPreview3D"),
  {
    ssr: false,
    loading: () => (
      <ModelFallback
        title="Loading 3D studio preview..."
        subtitle="Preparing interactive model"
      />
    ),
  }
);

interface CategoryPreviewModalProps {
  category: Category | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function CategoryPreviewModal({
  category,
  onClose,
  onPrev,
  onNext,
}: CategoryPreviewModalProps) {
  const [finishSelection, setFinishSelection] = useState<{
    categoryId: string;
    finishId: string;
  } | null>(null);
  const [draggedCategoryId, setDraggedCategoryId] = useState<string | null>(
    null
  );
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [customPhotoTex, setCustomPhotoTex] = useState<THREE.Texture | null>(
    null
  );

  const exportGroupRef = useRef<THREE.Group | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Hydration-safe ?dev=1 check using useSyncExternalStore
  const isDevMode = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("dev") === "1",
    () => false
  );

  useEffect(() => {
    if (!category) return;
    const handleArrows = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", handleArrows);
    return () => window.removeEventListener("keydown", handleArrows);
  }, [category, onPrev, onNext]);

  const selectedFinishId =
    finishSelection !== null && finishSelection.categoryId === category?.id
      ? finishSelection.finishId
      : category?.finishes[0]?.id ?? "";
  const hasDragged = draggedCategoryId === category?.id;

  const activeFinish =
    category?.finishes.find((f) => f.id === selectedFinishId) ??
    category?.finishes[0];
  const activeMaterialKey: MaterialKey =
    activeFinish?.materialKey ?? "glossy-polymer";

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const loader = new THREE.TextureLoader();
    loader.load(objectUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      setCustomPhotoTex((prev) => {
        prev?.dispose();
        return tex;
      });
      URL.revokeObjectURL(objectUrl);
    });
  };

  const handleExportGLB = async () => {
    if (!category || !exportGroupRef.current) return;
    setExporting(true);
    try {
      await exportObjectToGLB(exportGroupRef.current, `${category.id}.glb`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <GlassModal
      isOpen={Boolean(category)}
      onClose={onClose}
      titleId="category-modal-title"
      descriptionId="category-modal-desc"
      maxWidthClassName="max-w-5xl"
      headerContent={
        category ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-accent">
                  {category.number}
                </span>
                {category.badges.map((badge) => (
                  <GlassBadge key={badge} tone="readable">
                    {badge}
                  </GlassBadge>
                ))}
              </div>
              <h3
                id="category-modal-title"
                className="font-display text-2xl font-semibold text-ink sm:text-3xl"
              >
                {category.name}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {isDevMode && (
                <button
                  type="button"
                  onClick={handleExportGLB}
                  disabled={exporting}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2 px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {exporting ? "Exporting..." : "Export .glb"}
                </button>
              )}
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous product category"
                className="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next product category"
                className="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null
      }
    >
      {category && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive 3D Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-b from-surface to-bg-alt sm:h-96">
              <CategoryPreview3D
                key={`${category.id}-${resetKey}`}
                category={category}
                materialKey={activeMaterialKey}
                mode="modal"
                autoRotate={autoRotate}
                customPhotoTexture={customPhotoTex}
                exportGroupRef={exportGroupRef}
                onInteract={() => setDraggedCategoryId(category.id)}
              />

              <div
                aria-hidden="true"
                className={cn(
                  "glass-chip-readable pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink transition-opacity duration-300",
                  hasDragged ? "opacity-0" : "opacity-100"
                )}
              >
                <Move3d className="h-3.5 w-3.5 text-accent" />
                Drag to rotate • Scroll/pinch to zoom
              </div>

              {activeFinish && (
                <div className="glass-chip-readable pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-ink">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: activeFinish.swatchColor }}
                  />
                  {activeFinish.name}
                </div>
              )}

              {/* Viewer Controls: Try Your Photo, Auto-Rotate, Reset View */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                  aria-label="Upload your own photo to preview on 3D model"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="glass-chip-readable inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink transition hover:bg-surface"
                >
                  <ImagePlus className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Try your photo
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-label={autoRotate ? "Pause auto-rotation" : "Start auto-rotation"}
                  className="glass-chip-readable inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface"
                >
                  {autoRotate ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setResetKey((k) => k + 1)}
                  aria-label="Reset 3D camera view"
                  className="glass-chip-readable inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Finish Switcher */}
            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Select Material Finish
              </p>
              <div className="flex flex-wrap gap-2">
                {category.finishes.map((finish) => {
                  const isSelected = finish.id === activeFinish?.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() =>
                        setFinishSelection({
                          categoryId: category.id,
                          finishId: finish.id,
                        })
                      }
                      aria-pressed={isSelected}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                        isSelected
                          ? "border-accent bg-accent text-white shadow-sm"
                          : "border-ink/10 bg-surface/75 text-ink-muted hover:bg-surface hover:text-ink"
                      )}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/15"
                        style={{ backgroundColor: finish.swatchColor }}
                        aria-hidden="true"
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
              {activeFinish && (
                <p className="text-xs text-ink-muted">
                  {activeFinish.shortDescription}
                </p>
              )}
            </div>
          </div>

          {/* Specifications & App CTA */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
            <div className="space-y-5">
              <p
                id="category-modal-desc"
                className="text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                {category.description}
              </p>

              {/* Print Method */}
              <div className="glass-surface rounded-2xl p-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Print Method
                </div>
                <p className="mt-1 text-sm font-medium text-ink">
                  {category.printMethod}
                </p>
              </div>

              {/* Specs List */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Craftsmanship &amp; Material Specs
                </h4>
                <dl className="space-y-2">
                  {category.materialSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-ink/8 bg-surface/70 px-3.5 py-2.5"
                    >
                      <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-accent-2"
                          aria-hidden="true"
                        />
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-sm text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Supported Sizes / Options */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  Sizes &amp; Options
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.sizeOptions.map((size) => (
                    <span
                      key={size}
                      className="glass-chip-readable rounded-full px-3 py-1 text-xs font-medium text-ink"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Design in App CTA */}
            <div className="space-y-3 border-t border-ink/8 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Smartphone className="h-4 w-4 text-accent" aria-hidden="true" />
                  Design this in the Soul Print app
                </span>
                <a
                  href="#get-app"
                  onClick={onClose}
                  className="text-xs font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Jump to App Download
                </a>
              </div>
              <StoreButtons compact />
            </div>
          </div>
        </div>
      )}
    </GlassModal>
  );
}
