"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useModalFocusTrap } from "@/hooks/useModalFocusTrap";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn } from "@/lib/utils";

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  descriptionId?: string;
  headerContent: ReactNode;
  children: ReactNode;
  maxWidthClassName?: string;
}

export function GlassModal({
  isOpen,
  onClose,
  titleId,
  descriptionId,
  headerContent,
  children,
  maxWidthClassName = "max-w-4xl",
}: GlassModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionSafe();

  useModalFocusTrap({
    isOpen,
    containerRef: panelRef,
    onClose,
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-6"
          role="presentation"
        >
          {/* Backdrop: --text at 30% with blur */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/30 backdrop-blur-md"
          />

          {/* Dialog panel on light frosted glass */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 16 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 10 }
            }
            transition={{
              duration: reducedMotion ? 0.15 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "glass-surface-strong relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[1.75rem] text-ink shadow-2xl",
              maxWidthClassName
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/8 px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0 flex-1">{headerContent}</div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="glass-pill inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted transition hover:bg-ink/5 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="glass-scroll flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
