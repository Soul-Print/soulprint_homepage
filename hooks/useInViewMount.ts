"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Observes when a container approaches the viewport so heavy 3D canvases
 * mount lazily and pause or unmount cleanly when scrolled far away.
 */
export function useInViewMount(options?: {
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  const rootMargin = options?.rootMargin ?? "180px";
  const once = options?.once ?? false;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsInView(true);
          setHasEntered(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsInView(false);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return { ref, isInView, hasEntered };
}
