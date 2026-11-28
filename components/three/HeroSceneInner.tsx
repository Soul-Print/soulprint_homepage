"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Category, MaterialKey } from "@/types";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ShowcaseModel } from "@/components/three/ShowcaseModel";
import { ModelFallback } from "@/components/three/ModelFallback";
import { getSamplePhotoTexture } from "@/components/three/photoTexture";
import { THEME } from "@/lib/themeColors";

interface HeroSceneInnerProps {
  category: Category;
  materialKey: MaterialKey;
  onInteract: () => void;
}

function FloatingGiftStudioAccents({
  accentColor,
  reducedMotion,
}: {
  accentColor: string;
  reducedMotion: boolean;
}) {
  const orbitRef = useRef<THREE.Group | null>(null);
  const texA = useMemo(() => getSamplePhotoTexture({ variant: 0 }), []);
  const texB = useMemo(() => getSamplePhotoTexture({ variant: 1 }), []);
  const texC = useMemo(() => getSamplePhotoTexture({ variant: 2 }), []);

  useFrame((state, delta) => {
    if (reducedMotion || !orbitRef.current) return;
    orbitRef.current.rotation.y += delta * 0.2;
    // Gentle pointer parallax
    const targetX = state.pointer.y * 0.08;
    const targetZ = -state.pointer.x * 0.08;
    orbitRef.current.rotation.x = THREE.MathUtils.damp(
      orbitRef.current.rotation.x,
      targetX,
      3.5,
      delta
    );
    orbitRef.current.rotation.z = THREE.MathUtils.damp(
      orbitRef.current.rotation.z,
      targetZ,
      3.5,
      delta
    );
  });

  const cards = [
    {
      pos: [1.38, 0.55, -0.32] as [number, number, number],
      rot: [0.15, -0.5, 0.12] as [number, number, number],
      tex: texA,
    },
    {
      pos: [-1.42, -0.22, 0.28] as [number, number, number],
      rot: [-0.1, 0.65, -0.14] as [number, number, number],
      tex: texB,
    },
    {
      pos: [0.95, -0.76, 0.62] as [number, number, number],
      rot: [0.22, -0.3, -0.08] as [number, number, number],
      tex: texC,
    },
  ];

  const bokehSpheres = [
    { pos: [-1.2, 0.85, -0.5] as [number, number, number], r: 0.09, color: THEME.orbBlush },
    { pos: [1.25, -0.55, -0.6] as [number, number, number], r: 0.11, color: THEME.orbPeach },
    { pos: [-0.95, -0.82, 0.45] as [number, number, number], r: 0.07, color: THEME.orbLavender },
  ];

  return (
    <>
      {/* Subtle frosted glass pedestal & soft halo */}
      <mesh position={[0, -1.2, 0]} receiveShadow>
        <cylinderGeometry args={[1.25, 1.35, 0.08, 48]} />
        <meshPhysicalMaterial
          color={THEME.surface}
          roughness={0.18}
          metalness={0.02}
          clearcoat={0.85}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh position={[0, -0.05, -1.55]}>
        <circleGeometry args={[1.65, 48]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.08} />
      </mesh>

      {!reducedMotion && (
        <Sparkles
          count={24}
          scale={[3.8, 3.2, 3.2]}
          size={2.0}
          speed={0.32}
          opacity={0.45}
          color={THEME.highlight}
        />
      )}

      <group ref={orbitRef}>
        {cards.map((card, i) => (
          <Float
            key={i}
            enabled={!reducedMotion}
            speed={1.35 + i * 0.25}
            rotationIntensity={0.22}
            floatIntensity={0.24}
          >
            <group position={card.pos} rotation={card.rot}>
              <RoundedBox args={[0.38, 0.46, 0.024]} radius={0.03} smoothness={3}>
                <meshPhysicalMaterial
                  color={THEME.surface}
                  roughness={0.2}
                  clearcoat={0.85}
                />
              </RoundedBox>
              <mesh position={[0, 0.015, 0.014]}>
                <planeGeometry args={[0.32, 0.36]} />
                <meshStandardMaterial map={card.tex} roughness={0.3} />
              </mesh>
            </group>
          </Float>
        ))}

        {/* Mini floating gift box — accent ribbon on orb blush body */}
        <Float
          enabled={!reducedMotion}
          speed={1.6}
          rotationIntensity={0.3}
          floatIntensity={0.25}
        >
          <group position={[-1.25, 0.48, 0.38]} rotation={[0.2, 0.45, -0.12]}>
            <RoundedBox args={[0.24, 0.22, 0.24]} radius={0.03} smoothness={3}>
              <meshPhysicalMaterial color={THEME.orbBlush} roughness={0.35} clearcoat={0.4} />
            </RoundedBox>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.25, 0.23, 0.045]} />
              <meshStandardMaterial color={THEME.accent} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.045, 0.23, 0.25]} />
              <meshStandardMaterial color={THEME.accent} roughness={0.3} />
            </mesh>
          </group>
        </Float>

        {/* Soft pastel bokeh spheres */}
        {bokehSpheres.map((b, idx) => (
          <Float
            key={`bokeh-${idx}`}
            enabled={!reducedMotion}
            speed={1.2 + idx * 0.3}
            floatIntensity={0.3}
          >
            <mesh position={b.pos}>
              <sphereGeometry args={[b.r, 16, 16]} />
              <meshPhysicalMaterial
                color={b.color}
                roughness={0.15}
                transmission={0.4}
                transparent
                opacity={0.75}
              />
            </mesh>
          </Float>
        ))}
      </group>
    </>
  );
}

export default function HeroSceneInner({
  category,
  materialKey,
  onInteract,
}: HeroSceneInnerProps) {
  const reducedMotion = useReducedMotionSafe();

  const fallback = (
    <ModelFallback
      categoryId={category.id}
      title={category.name}
      subtitle={category.tagline}
      accentColor={category.accentColor}
    />
  );

  return (
    <SceneCanvas
      fallback={fallback}
      ariaLabel={`Interactive 3D showcase of Soul Print ${category.name}: ${category.tagline}. Drag horizontally or vertically to rotate and inspect finishes.`}
      cameraDistance={category.modelConfig.cameraDistance}
      autoRotate
      allowZoom={false}
      frameloop="always"
      onUserInteract={onInteract}
    >
      <ShowcaseModel
        categoryId={category.id}
        modelConfig={category.modelConfig}
        materialKey={materialKey}
        photoVariant={0}
        enableFloat
      />
      <FloatingGiftStudioAccents
        accentColor={category.accentColor}
        reducedMotion={reducedMotion}
      />
    </SceneCanvas>
  );
}
