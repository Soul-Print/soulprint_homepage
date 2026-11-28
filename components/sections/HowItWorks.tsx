"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  CheckCircle2,
  ImagePlus,
  PackageCheck,
  QrCode,
  SlidersHorizontal,
} from "lucide-react";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: typeof ImagePlus;
  accent: string;
}

const STEPS: readonly StepItem[] = [
  {
    number: "01",
    title: "Upload Photo",
    description:
      "Pick a portrait, couple shot, or family memory straight from your phone gallery—our app checks resolution automatically.",
    icon: ImagePlus,
    accent: "from-accent/15 to-accent/5 text-accent",
  },
  {
    number: "02",
    title: "Pick Product & Customize",
    description:
      "Choose from 9 categories, select your phone model or size, test glossy, matte, glass, or plush finishes, and adjust crop.",
    icon: SlidersHorizontal,
    accent: "from-highlight/20 to-highlight/5 text-ink-muted",
  },
  {
    number: "03",
    title: "Pay via UPI",
    description:
      "Check out in seconds with Google Pay, PhonePe, Paytm, BHIM, or any UPI app—zero hidden fees and instant order confirmation.",
    icon: QrCode,
    accent: "from-accent-2/15 to-accent-2/5 text-accent-2",
  },
  {
    number: "04",
    title: "All-India Delivery or Local Store Pickup",
    description:
      "Pick up directly at our Rayakottai Road studio near Tata Electronics with no shipping fee, or track courier delivery across India.",
    icon: PackageCheck,
    accent: "from-highlight/15 to-highlight/5 text-accent",
  },
] as const;

function StepMicroVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div
        aria-hidden="true"
        className="mt-4 flex items-center justify-between rounded-xl border border-ink/8 bg-surface/75 px-3 py-2.5"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent via-highlight to-accent-2 ring-1 ring-black/10" />
          <div className="space-y-1">
            <div className="h-1.5 w-16 rounded-full bg-ink/25" />
            <div className="h-1.5 w-10 rounded-full bg-ink/12" />
          </div>
        </div>
        <span className="font-mono text-[10px] font-semibold text-accent-2">
          HD OK
        </span>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        aria-hidden="true"
        className="mt-4 flex items-center justify-between rounded-xl border border-ink/8 bg-surface/75 px-3 py-2.5"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-4 w-4 rounded-full bg-accent ring-2 ring-ink/20" />
          <span className="h-4 w-4 rounded-full bg-ink-muted" />
          <span className="h-4 w-4 rounded-full bg-accent-2" />
          <span className="h-4 w-4 rounded-full bg-highlight" />
        </div>
        <span className="text-[11px] font-medium text-ink-muted">
          Finish + Crop
        </span>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div
        aria-hidden="true"
        className="mt-4 flex items-center justify-between rounded-xl border border-ink/8 bg-surface/75 px-3 py-2.5"
      >
        <span className="font-mono text-[11px] font-semibold tracking-wide text-ink">
          UPI • INSTANT
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-2">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Verified
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-ink/8 bg-surface/75 px-3 py-2.5 text-[11px] font-medium text-ink-muted"
    >
      <span className="rounded-md bg-accent-2/15 px-2 py-0.5 text-accent-2">
        Rayakottai Pickup
      </span>
      <span className="text-ink-muted">/</span>
      <span className="rounded-md bg-accent-2/15 px-2 py-0.5 text-accent-2">
        Pan-India
      </span>
    </div>
  );
}

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section id="how-it-works" className="relative bg-bg py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="From phone gallery to gift-wrapped keepsake in four steps."
            description="No design software needed. Upload a memory, preview your finish, pay via UPI, and choose studio pickup or doorstep delivery."
          />
        </Reveal>

        <div ref={containerRef} className="relative">
          {/* Desktop horizontal scroll-linked progress line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-10 left-10 hidden h-0.5 overflow-hidden rounded-full bg-ink/8 lg:block"
          >
            <motion.div
              style={reducedMotion ? { scaleX: 1 } : { scaleX: lineScale }}
              className="h-full w-full origin-left bg-gradient-to-r from-accent to-highlight"
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="h-full">
                  <Reveal delay={idx * 0.09} className="h-full">
                    <div className="glass-surface relative flex h-full flex-col justify-between rounded-[1.5rem] p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/8 bg-gradient-to-br ${step.accent}`}
                          >
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-ink-muted">
                            STEP {step.number}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                          {step.description}
                        </p>
                      </div>

                      <StepMicroVisual index={idx} />
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
