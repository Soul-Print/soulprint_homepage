"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { THEME } from "@/lib/themeColors";

interface StudioLightingProps {
  showContactShadows?: boolean;
  shadowY?: number;
}

/**
 * Bright studio light rig tuned for the milk-white theme:
 * - Large soft warm key light + cool mint fill + rim separation
 * - Procedural softbox Lightformers inside <Environment> (no external HDR fetch)
 * - Soft warm-gray ContactShadows so products sit naturally on light glass
 */
export function StudioLighting({
  showContactShadows = true,
  shadowY = -1.25,
}: StudioLightingProps) {
  return (
    <>
      <ambientLight intensity={0.68} color={THEME.bg} />

      {/* Warm studio key light */}
      <directionalLight
        position={[3.6, 5.2, 4.4]}
        intensity={1.85}
        color={THEME.orbPeach}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />

      {/* Cool mint fill / rim for edge definition on milk bg */}
      <directionalLight
        position={[-4.2, 2.8, -3.5]}
        intensity={1.15}
        color={THEME.orbMint}
      />

      {/* Subtle warm terracotta bounce from below-left */}
      <pointLight
        position={[-2.4, -1.2, 2.8]}
        intensity={0.65}
        distance={10}
        color={THEME.orbBlush}
      />

      {/* Procedural bright softbox environment map */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color={THEME.surface}
            scale={[10, 5, 1]}
            position={[0, 4.8, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color={THEME.orbMint}
            scale={[6, 6, 1]}
            position={[-5, 1.5, -1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.35}
            color={THEME.orbPeach}
            scale={[5, 5, 1]}
            position={[5, 0.8, 1.5]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.1}
            color={THEME.highlight}
            scale={4}
            position={[0, 1.5, -5]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      {showContactShadows && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={0.28}
          scale={5.2}
          blur={2.6}
          far={3.2}
          resolution={256}
          color={THEME.textMuted}
        />
      )}
    </>
  );
}
