"use client";

import { useMemo } from "react";
import { Float } from "@react-three/drei";
import type { MaterialKey } from "@/types";
import { useInViewMount } from "@/hooks/useInViewMount";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { buildMaterialProps } from "@/components/three/ProceduralProducts";
import { MATERIAL_PROFILES } from "@/data/materials";

interface MaterialSphere3DProps {
  materialKey: MaterialKey;
}

function MaterialOrb({ materialKey }: { materialKey: MaterialKey }) {
  const reducedMotion = useReducedMotionSafe();
  const props = useMemo(() => buildMaterialProps(materialKey), [materialKey]);

  return (
    <Float
      enabled={!reducedMotion}
      speed={1.8}
      rotationIntensity={0.35}
      floatIntensity={0.3}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.88, 48, 36]} />
        <meshPhysicalMaterial
          color={props.color}
          roughness={props.roughness}
          metalness={props.metalness}
          clearcoat={props.clearcoat}
          clearcoatRoughness={props.clearcoatRoughness}
          transmission={props.transmission}
          thickness={props.thickness}
          ior={props.ior}
          sheen={props.sheen}
          sheenRoughness={props.sheenRoughness}
          sheenColor={props.sheenColor}
          bumpMap={props.bumpMap}
          bumpScale={props.bumpScale}
          transparent={props.transparent}
          opacity={props.opacity}
        />
      </mesh>
    </Float>
  );
}

export default function MaterialSphere3D({
  materialKey,
}: MaterialSphere3DProps) {
  const { ref, isInView } = useInViewMount({ rootMargin: "140px", once: false });
  const profile = MATERIAL_PROFILES[materialKey];

  const swatchFallback = (
    <div
      role="img"
      aria-label={`${profile.name} material swatch`}
      className="flex h-full w-full items-center justify-center rounded-2xl border border-ink/8 bg-bg"
    >
      <div
        className="h-28 w-28 rounded-full border border-ink/10 shadow-xl"
        style={{ background: profile.swatchGradient }}
      />
    </div>
  );

  return (
    <div ref={ref} className="h-full w-full">
      {isInView ? (
        <SceneCanvas
          fallback={swatchFallback}
          ariaLabel={`Interactive 3D material sphere demonstrating ${profile.name} (${profile.groupLabel}). Drag to inspect light reflection.`}
          cameraDistance={2.8}
          autoRotate
          allowZoom={false}
          frameloop="always"
          shadowY={-1.08}
        >
          <MaterialOrb materialKey={materialKey} />
        </SceneCanvas>
      ) : (
        swatchFallback
      )}
    </div>
  );
}
