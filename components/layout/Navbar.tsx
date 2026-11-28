"use client";

import { useEffect, useState, useId } from "react";
import { Menu, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import type { SectionId } from "@/types";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { THEME } from "@/lib/themeColors";
import { cn } from "@/lib/utils";

export function BrandLogo() {
  const gradId = useId();

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 36 36"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={THEME.accent} />
            <stop offset="55%" stopColor={THEME.highlight} />
            <stop offset="100%" stopColor={THEME.accent2} />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="30"
          height="30"
          rx="9"
          fill={`url(#${gradId})`}
          fillOpacity="0.14"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
        />
        <rect
          x="9"
          y="10"
          width="14"
          height="16"
          rx="3"
          fill="none"
          stroke={THEME.text}
          strokeWidth="1.8"
        />
        <circle cx="23" cy="12" r="3.5" fill={THEME.accent} />
        <path
          d="M11.5 22.5l3.5-4 2.8 3 2.2-2.2 1.5 3.2z"
          fill={THEME.highlight}
        />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
        {SITE_CONFIG.brandName}
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds: SectionId[] = [
      "home",
      "catalog",
      "how-it-works",
      "craftsmanship",
      "store",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id as SectionId | undefined;
        if (top) setActiveSection(top);
      },
      {
        rootMargin: "-28% 0px -52% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6",
          scrolled
            ? "glass-surface-strong shadow-lg"
            : "glass-surface shadow-sm"
        )}
      >
        <a
          href="#home"
          aria-label="Soul Print home"
          className="rounded-full py-0.5 pr-2 transition hover:opacity-90"
        >
          <BrandLogo />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent/10 text-accent font-semibold"
                      : "text-ink-muted hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <a
            href="#get-app"
            className="hidden items-center gap-2 rounded-full border border-accent/30 bg-accent px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-accent-hover sm:inline-flex"
          >
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            Get the App
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-sheet"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="glass-pill inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Sheet Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-sheet"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reducedMotion ? 0.12 : 0.22 }}
            className="glass-surface-strong mx-auto mt-2.5 max-w-6xl rounded-3xl p-4 shadow-xl md:hidden"
          >
            <ul className="space-y-1.5">
              {SITE_CONFIG.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition",
                        isActive
                          ? "bg-accent/10 text-accent font-semibold"
                          : "text-ink-muted hover:bg-ink/5 hover:text-ink"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-accent"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-ink/8 pt-3">
              <a
                href="#get-app"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-base font-semibold text-white shadow-md"
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                Get the App
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
