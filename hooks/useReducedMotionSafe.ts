"use client";

import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Combines Framer Motion's reduced-motion detection with a media query fallback
 * so R3F animations and ambient CSS drift respect user accessibility settings.
 */
export function useReducedMotionSafe(): boolean {
  const fmReduced = useReducedMotion();
  const mqReduced = useMediaQuery("(prefers-reduced-motion: reduce)", false);
  return Boolean(fmReduced || mqReduced);
}
