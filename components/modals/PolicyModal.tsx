"use client";

import type { PolicyId } from "@/types";
import { POLICIES } from "@/data/policies";
import { GlassModal } from "@/components/ui/GlassModal";
import { GlassBadge } from "@/components/ui/GlassBadge";

interface PolicyModalProps {
  policyId: PolicyId | null;
  onClose: () => void;
}

export function PolicyModal({ policyId, onClose }: PolicyModalProps) {
  const doc = policyId ? POLICIES[policyId] : null;

  return (
    <GlassModal
      isOpen={Boolean(doc)}
      onClose={onClose}
      titleId="policy-modal-title"
      descriptionId="policy-modal-subtitle"
      maxWidthClassName="max-w-3xl"
      headerContent={
        doc ? (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <GlassBadge tone="teal">Soul Print Compliance</GlassBadge>
              <span className="font-mono text-xs text-ink-muted">
                Updated: {doc.lastUpdated}
              </span>
            </div>
            <h3
              id="policy-modal-title"
              className="font-display text-2xl font-semibold text-ink sm:text-3xl"
            >
              {doc.title}
            </h3>
            <p id="policy-modal-subtitle" className="text-sm text-ink-muted">
              {doc.subtitle}
            </p>
          </div>
        ) : null
      }
    >
      {doc && (
        <div className="space-y-6">
          {/* Quick Table of Contents */}
          {doc.sections.length > 2 && (
            <nav
              aria-label="Policy sections"
              className="rounded-2xl border border-ink/8 bg-bg/80 p-3.5"
            >
              <p className="mb-2 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                On this document
              </p>
              <div className="flex flex-wrap gap-2">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#policy-${doc.id}-${section.id}`}
                    className="glass-chip-readable rounded-full px-3 py-1 text-xs font-medium text-ink transition hover:bg-surface"
                  >
                    {section.heading}
                  </a>
                ))}
              </div>
            </nav>
          )}

          {/* Policy Sections */}
          <div className="space-y-6">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={`policy-${doc.id}-${section.id}`}
                className="scroll-mt-4 space-y-2.5"
              >
                <h4 className="text-base font-semibold text-ink sm:text-lg">
                  {section.heading}
                </h4>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-ink-muted sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      )}
    </GlassModal>
  );
}
