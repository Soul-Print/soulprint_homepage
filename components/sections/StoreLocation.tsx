"use client";

import { useId } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Store,
  Truck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { THEME } from "@/lib/themeColors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { Reveal } from "@/components/ui/Reveal";

function StudioMapIllustration() {
  const beaconId = useId();
  const routeId = useId();

  return (
    <div
      role="img"
      aria-label="Stylized illustration showing Soul Print Flagship Studio near Tata Electronics on Rayakottai Road, Thimjepalli, Krishnagiri District, with Pan-India shipping routes."
      className="relative overflow-hidden rounded-2xl border border-ink/8 bg-gradient-to-br from-bg via-surface to-bg-alt p-4"
    >
      <svg
        viewBox="0 0 420 220"
        className="h-44 w-full sm:h-52"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={beaconId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={THEME.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={THEME.accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={routeId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={THEME.accent} />
            <stop offset="50%" stopColor={THEME.highlight} />
            <stop offset="100%" stopColor={THEME.accent2} />
          </linearGradient>
        </defs>

        {/* Subtle grid lines */}
        <g stroke={`${THEME.text}0F`} strokeWidth="1">
          <line x1="0" y1="44" x2="420" y2="44" />
          <line x1="0" y1="88" x2="420" y2="88" />
          <line x1="0" y1="132" x2="420" y2="132" />
          <line x1="0" y1="176" x2="420" y2="176" />
          <line x1="84" y1="0" x2="84" y2="220" />
          <line x1="168" y1="0" x2="168" y2="220" />
          <line x1="252" y1="0" x2="252" y2="220" />
          <line x1="336" y1="0" x2="336" y2="220" />
        </g>

        {/* Rayakottai Road arterial curve */}
        <path
          d="M 18 186 Q 130 148, 210 120 T 404 54"
          fill="none"
          stroke={`${THEME.text}24`}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 18 186 Q 130 148, 210 120 T 404 54"
          fill="none"
          stroke={`${THEME.surface}E6`}
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Pan-India courier arcs radiating from studio */}
        <path
          d="M 188 124 Q 255 34, 368 42"
          fill="none"
          stroke={`url(#${routeId})`}
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M 188 124 Q 112 46, 56 62"
          fill="none"
          stroke={`url(#${routeId})`}
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />

        {/* Landmark: Tata Electronics */}
        <rect
          x="104"
          y="148"
          width="74"
          height="26"
          rx="6"
          fill={THEME.surface}
          stroke={`${THEME.text}2E`}
        />
        <text
          x="141"
          y="165"
          textAnchor="middle"
          fill={THEME.textMuted}
          fontSize="9"
          fontWeight="600"
        >
          Tata Electronics
        </text>

        {/* Soul Print Studio Beacon */}
        <circle cx="188" cy="124" r="42" fill={`url(#${beaconId})`} />
        <circle
          cx="188"
          cy="124"
          r="9"
          fill={THEME.accent}
          stroke={THEME.surface}
          strokeWidth="2.5"
        />
        <rect
          x="198"
          y="96"
          width="116"
          height="24"
          rx="12"
          fill={THEME.text}
        />
        <text
          x="256"
          y="112"
          textAnchor="middle"
          fill={THEME.surface}
          fontSize="9.5"
          fontWeight="700"
        >
          Soul Print Studio
        </text>

        {/* Labels */}
        <text x="26" y="205" fill={THEME.textMuted} fontSize="9.5" fontWeight="600">
          Rayakottai Road • Thimjepalli
        </text>
        <text x="308" y="34" fill={THEME.accent2} fontSize="9.5" fontWeight="600">
          Pan-India Courier
        </text>
      </svg>
    </div>
  );
}

export function StoreLocation() {
  return (
    <section id="store" className="relative bg-bg py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Studio & Fulfillment"
            title="Visit our Krishnagiri studio or ship across India."
            description="Every order is printed at our flagship Rayakottai Road studio—collect locally with zero shipping cost or receive tracked doorstep courier delivery."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Flagship Studio Card */}
          <Reveal className="lg:col-span-6">
            <GlassCard strong className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <GlassBadge tone="accent">
                    <Store className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Flagship Print Studio
                  </GlassBadge>
                  <span className="glass-chip-readable inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {SITE_CONFIG.store.hours}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {SITE_CONFIG.store.name}
                  </h3>
                  <address className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted not-italic sm:text-base">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>
                      {SITE_CONFIG.store.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </address>
                </div>

                <StudioMapIllustration />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={SITE_CONFIG.store.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-accent-hover"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                </a>
                <span className="text-xs text-ink-muted">
                  PIN: 635113 • Krishnagiri District
                </span>
              </div>
            </GlassCard>
          </Reveal>

          {/* Two-Column Fulfillment Comparison */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {/* Local Store Pickup */}
            <Reveal delay={0.08}>
              <GlassCard className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-highlight/30 bg-highlight/15 text-ink-muted">
                      <Store className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        Local Studio Pickup
                      </h3>
                      <p className="text-xs font-medium text-ink-muted">
                        Rayakottai Road Counter • Zero Shipping Fee
                      </p>
                    </div>
                  </div>
                  <span className="glass-chip-readable max-w-full rounded-full px-3 py-1 text-center font-mono text-xs whitespace-normal break-words text-ink">
                    {SITE_CONFIG.store.pickupReadyWindow}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {SITE_CONFIG.store.pickupInstructions.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-highlight"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>

            {/* All-India Courier Delivery */}
            <Reveal delay={0.14}>
              <GlassCard className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-2/30 bg-accent-2/15 text-accent-2">
                      <Truck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        All-India Courier Delivery
                      </h3>
                      <p className="text-xs font-medium text-accent-2">
                        {SITE_CONFIG.shipping.coverage}
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-ink/8 bg-surface/75 p-3">
                    <dt className="text-[11px] font-semibold text-ink-muted uppercase">
                      Studio Dispatch
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-ink">
                      {SITE_CONFIG.shipping.dispatchWindow}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ink/8 bg-surface/75 p-3">
                    <dt className="text-[11px] font-semibold text-ink-muted uppercase">
                      Tamil Nadu
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-ink">
                      {SITE_CONFIG.shipping.tamilNaduDeliveryWindow}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ink/8 bg-surface/75 p-3">
                    <dt className="text-[11px] font-semibold text-ink-muted uppercase">
                      Pan-India
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-ink">
                      {SITE_CONFIG.shipping.panIndiaDeliveryWindow}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                  {SITE_CONFIG.shipping.trackingNote}
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
