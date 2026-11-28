"use client";

import { useEffect, useState } from "react";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";

/**
 * GLB Pipeline Notes:
 * - By default, all categories have glbPath: undefined in categories.ts.
 * - ZERO network calls or 404s occur unless glbPath is explicitly provided.
 * - When glbPath is provided, modelExists probes it cleanly.
 */

const availabilityCache = new Map<string, boolean>();

export async function modelExists(path: string): Promise<boolean> {
  if (!path) return false;
  const cached = availabilityCache.get(path);
  if (cached !== undefined) return cached;

  try {
    const response = await fetch(path, { method: "HEAD" });
    const contentType = response.headers.get("content-type") ?? "";
    const isValid = response.ok && !contentType.toLowerCase().includes("text/html");
    availabilityCache.set(path, isValid);
    return isValid;
  } catch {
    availabilityCache.set(path, false);
    return false;
  }
}

export function useModelAvailability(glbPath?: string): {
  isAvailable: boolean;
  checked: boolean;
} {
  // Derive empty-path result without an effect setState
  const cached = glbPath ? availabilityCache.get(glbPath) : undefined;
  const [asyncState, setAsyncState] = useState<{
    path: string;
    available: boolean;
    checked: boolean;
  } | null>(() =>
    glbPath && cached !== undefined
      ? { path: glbPath, available: cached, checked: true }
      : null
  );

  useEffect(() => {
    if (!glbPath) return;

    let cancelled = false;
    // Always resolve via promise so setState stays out of the sync effect body
    Promise.resolve(modelExists(glbPath)).then((exists) => {
      if (!cancelled) {
        setAsyncState({ path: glbPath, available: exists, checked: true });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [glbPath]);

  if (!glbPath) {
    return { isAvailable: false, checked: true };
  }

  if (asyncState && asyncState.path === glbPath) {
    return { isAvailable: asyncState.available, checked: asyncState.checked };
  }

  if (cached !== undefined) {
    return { isAvailable: cached, checked: true };
  }

  return { isAvailable: false, checked: false };
}

/**
 * Only invoked inside safe conditional wrappers when glbPath exists.
 */
export function useGLBModel(glbPath: string): { scene: Group } {
  const gltf = useGLTF(glbPath);
  return { scene: gltf.scene };
}
