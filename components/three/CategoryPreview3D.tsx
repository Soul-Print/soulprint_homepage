"use client";

import { useState, type RefObject } from "react";
import { Rotate3d } from "lucide-react";
import type * as THREE from "three";
import type { Category, MaterialKey } from "@/types";
import { useInViewMount } from "@/hooks/useInViewMount";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ShowcaseModel } from "@/components/three/ShowcaseModel";
import { ModelFallback } from "@/components/three/ModelFallback";

interface CategoryPreview3DProps {
  category: Category;
  materialKey: MaterialKey;
  mode: "card" | "modal";
  onInteract?: () => void;
  autoRotate?: boolean;
  customPhotoTexture?: THREE.Texture | null;
  exportGroupRef?: RefObject<THREE.Group | null>;
}

/**
 * 3D Preview Management Strategy (Mobile-First Performance):
 * - In "card" mode on mobile (< 768px), we render a crisp static studio poster
 *   (`ModelFallback`) with a "Tap for 3D" chip until explicitly tapped.
 * - On desktop (>= 768px), cards lazy-mount via `useInViewMount` with
 *   `frameloop="demand"` and unmount offscreen to respect WebGL context limits.
 * - In "modal" mode, a full interactive `SceneCanvas` mounts with orbit,
 *   live finish switching, custom photo texture preview, and ?dev=1 GLB export.
 */
export default function CategoryPreview3D({
  category,
  materialKey,
  mode,
  onInteract,
  autoRotate = true,
  customPhotoTexture = null,
  exportGroupRef,
}: CategoryPreview3DProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)", false);
  const { ref, isInView } = useInViewMount({
    rootMargin: "100px",
    once: false,
  });
  const [mobile3DEnabled, setMobile3DEnabled] = useState(false);

  const fallback = (
    <ModelFallback
      categoryId={category.id}
      title={category.name}
      subtitle={category.finishes[0]?.name}
      accentColor={category.accentColor}
      compact={mode === "card"}
    />
  );

  if (mode === "modal") {
    return (
      <div className="h-full w-full">
        <SceneCanvas
          fallback={fallback}
          ariaLabel={`Interactive 3D preview of ${category.name} in ${materialKey} finish. Drag to rotate.`}
          cameraDistance={category.modelConfig.cameraDistance}
          autoRotate={autoRotate}
          allowZoom
          frameloop="always"
          onUserInteract={onInteract}
        >
          <ShowcaseModel
            categoryId={category.id}
            modelConfig={category.modelConfig}
            materialKey={materialKey}
            photoVariant={0}
            enableFloat
            customPhotoTexture={customPhotoTexture}
            exportGroupRef={exportGroupRef}
          />
        </SceneCanvas>
      </div>
    );
  }

  const shouldMountCardCanvas = isDesktop ? isInView : mobile3DEnabled && isInView;

  return (
    <div ref={ref} className="relative h-full w-full">
      {shouldMountCardCanvas ? (
        <SceneCanvas
          fallback={fallback}
          ariaLabel={`3D preview of ${category.name}`}
          cameraDistance={category.modelConfig.cameraDistance + 0.35}
          autoRotate={false}
          allowZoom={false}
          frameloop="demand"
          showContactShadows={false}
        >
          <ShowcaseModel
            categoryId={category.id}
            modelConfig={category.modelConfig}
            materialKey={materialKey}
            photoVariant={0}
            enableFloat={false}
          />
        </SceneCanvas>
      ) : (
        <div className="relative h-full w-full">
          {fallback}
          {!isDesktop && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobile3DEnabled(true);
              }}
              aria-label={`Activate interactive 3D preview for ${category.name}`}
              className="glass-chip-readable absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-ink transition hover:bg-surface"
            >
              <Rotate3d className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Tap for 3D
            </button>
          )}
        </div>
      )}
    </div>
  );
}
