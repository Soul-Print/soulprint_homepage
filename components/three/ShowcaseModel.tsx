"use client";

import { useEffect, useMemo, type RefObject } from "react";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { CategoryId, MaterialKey, ModelConfig } from "@/types";
import { useGLBModel, useModelAvailability } from "@/hooks/useGLBModel";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import {
  buildMaterialProps,
  ProceduralProduct,
} from "@/components/three/ProceduralProducts";
import { getSamplePhotoTexture } from "@/components/three/photoTexture";

interface ShowcaseModelProps {
  categoryId: CategoryId;
  modelConfig: ModelConfig;
  materialKey: MaterialKey;
  photoVariant?: number;
  enableFloat?: boolean;
  customPhotoTexture?: THREE.Texture | null;
  exportGroupRef?: RefObject<THREE.Group | null>;
}

interface GLBInstanceProps {
  glbPath: string;
  materialKey: MaterialKey;
  photoVariant: number;
  customPhotoTexture?: THREE.Texture | null;
}

/**
 * Renders a loaded Blender glTF (.glb) scene and swaps materials cleanly:
 * - Any mesh named PRINT_SURFACE* receives the active photo texture (flipY = false)
 * - Any mesh named BODY* receives the active finish's MeshPhysicalMaterial props
 */
function GLBModelInstance({
  glbPath,
  materialKey,
  photoVariant,
  customPhotoTexture,
}: GLBInstanceProps) {
  const { scene } = useGLBModel(glbPath);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    const photoTex =
      customPhotoTexture ??
      getSamplePhotoTexture({
        flipY: false,
        variant: photoVariant,
      });
    const matProps = buildMaterialProps(materialKey);

    clone.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.castShadow = true;
      node.receiveShadow = true;

      const meshName = node.name.toUpperCase();
      if (meshName.includes("PRINT_SURFACE")) {
        node.material = new THREE.MeshPhysicalMaterial({
          map: photoTex,
          roughness: materialKey === "matte-polymer" ? 0.62 : 0.16,
          clearcoat: materialKey === "matte-polymer" ? 0.08 : 0.9,
        });
      } else if (meshName.includes("BODY")) {
        node.material = new THREE.MeshPhysicalMaterial({
          color: matProps.color,
          roughness: matProps.roughness,
          metalness: matProps.metalness,
          clearcoat: matProps.clearcoat,
          clearcoatRoughness: matProps.clearcoatRoughness,
          transmission: matProps.transmission,
          thickness: matProps.thickness,
          ior: matProps.ior,
          sheen: matProps.sheen,
          sheenRoughness: matProps.sheenRoughness,
          sheenColor: matProps.sheenColor,
          bumpMap: matProps.bumpMap,
          bumpScale: matProps.bumpScale,
          transparent: matProps.transparent,
          opacity: matProps.opacity,
        });
      }
    });

    return clone;
  }, [scene, materialKey, photoVariant, customPhotoTexture]);

  useEffect(() => {
    return () => {
      clonedScene.traverse((node) => {
        if (node instanceof THREE.Mesh) {
          if (Array.isArray(node.material)) {
            node.material.forEach((m) => m.dispose());
          } else if (node.material) {
            node.material.dispose();
          }
        }
      });
    };
  }, [clonedScene]);

  return <primitive object={clonedScene} />;
}

export function ShowcaseModel({
  categoryId,
  modelConfig,
  materialKey,
  photoVariant = 0,
  enableFloat = true,
  customPhotoTexture = null,
  exportGroupRef,
}: ShowcaseModelProps) {
  const reducedMotion = useReducedMotionSafe();
  const { isAvailable } = useModelAvailability(modelConfig.glbPath);
  const shouldFloat = enableFloat && !reducedMotion;

  const content = (
    <group
      ref={exportGroupRef}
      scale={modelConfig.scale}
      position={[
        modelConfig.position[0],
        modelConfig.position[1],
        modelConfig.position[2],
      ]}
      rotation={[
        modelConfig.rotation[0],
        modelConfig.rotation[1],
        modelConfig.rotation[2],
      ]}
    >
      {isAvailable && modelConfig.glbPath ? (
        <GLBModelInstance
          glbPath={modelConfig.glbPath}
          materialKey={materialKey}
          photoVariant={photoVariant}
          customPhotoTexture={customPhotoTexture}
        />
      ) : (
        <ProceduralProduct
          categoryId={categoryId}
          materialKey={materialKey}
          photoVariant={photoVariant}
          customPhotoTexture={customPhotoTexture}
        />
      )}
    </group>
  );

  if (!shouldFloat) {
    return content;
  }

  return (
    <Float
      speed={1.7}
      rotationIntensity={0.22}
      floatIntensity={0.32}
      floatingRange={[-0.06, 0.06]}
    >
      {content}
    </Float>
  );
}
