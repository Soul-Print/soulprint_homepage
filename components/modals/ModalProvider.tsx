"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Category, PolicyId } from "@/types";
import { CATEGORIES } from "@/data/categories";
import { CategoryPreviewModal } from "@/components/modals/CategoryPreviewModal";
import { PolicyModal } from "@/components/modals/PolicyModal";

interface ModalContextValue {
  openCategory: (category: Category) => void;
  openPolicy: (policyId: PolicyId) => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function useModals(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals must be used inside ModalProvider");
  }
  return ctx;
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyId | null>(null);

  const openCategory = useCallback((category: Category) => {
    setActiveCategory(category);
  }, []);

  const openPolicy = useCallback((policyId: PolicyId) => {
    setActivePolicy(policyId);
  }, []);

  const handlePrevCategory = useCallback(() => {
    setActiveCategory((current) => {
      if (!current) return null;
      const idx = CATEGORIES.findIndex((c) => c.id === current.id);
      const prevIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
      return CATEGORIES[prevIdx] ?? current;
    });
  }, []);

  const handleNextCategory = useCallback(() => {
    setActiveCategory((current) => {
      if (!current) return null;
      const idx = CATEGORIES.findIndex((c) => c.id === current.id);
      const nextIdx = (idx + 1) % CATEGORIES.length;
      return CATEGORIES[nextIdx] ?? current;
    });
  }, []);

  const value = useMemo(
    () => ({ openCategory, openPolicy }),
    [openCategory, openPolicy]
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      <CategoryPreviewModal
        category={activeCategory}
        onClose={() => setActiveCategory(null)}
        onPrev={handlePrevCategory}
        onNext={handleNextCategory}
      />
      <PolicyModal
        policyId={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </ModalContext.Provider>
  );
}
