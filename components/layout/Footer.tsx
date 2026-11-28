"use client";

import { MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { PolicyId } from "@/types";
import { BrandLogo } from "@/components/layout/Navbar";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { useModals } from "@/components/modals/ModalProvider";

const POLICY_BUTTONS: ReadonlyArray<{ id: PolicyId; label: string }> = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms & Conditions" },
  { id: "shipping", label: "Shipping & Refund Policy" },
  { id: "contact", label: "Contact Info" },
];

export function Footer() {
  const { openPolicy } = useModals();

  return (
    <footer className="relative border-t border-ink/8 bg-surface/70 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Studio Summary */}
          <div className="space-y-4 lg:col-span-5">
            <BrandLogo />
            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              {SITE_CONFIG.shortDescription}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-ink-muted">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.store.fullAddress}</span>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-ink-muted transition hover:text-accent"
                >
                  Home
                </a>
              </li>
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-ink-muted transition hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download + Policies */}
          <div className="space-y-5 lg:col-span-4">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
                Download Soul Print
              </h3>
              <StoreButtons compact />
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
                Policies & Support
              </h3>
              <div className="flex flex-wrap gap-2">
                {POLICY_BUTTONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openPolicy(item.id)}
                    className="glass-pill cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-muted transition hover:bg-surface hover:text-ink"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-ink/8 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {SITE_CONFIG.legalEntityName}. All rights reserved. GSTIN: {SITE_CONFIG.gstin}
          </p>
          <p className="inline-flex items-center gap-1.5 text-accent-2 font-medium">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            UPI Enabled • Rayakottai Pickup & Pan-India Courier
          </p>
        </div>
      </div>
    </footer>
  );
}
