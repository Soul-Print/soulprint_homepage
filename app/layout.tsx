import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { THEME } from "@/lib/themeColors";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.shortDescription,
  keywords: [
    "Soul Print",
    "custom photo gifts India",
    "custom phone cover",
    "photo mug print",
    "Krishnagiri photo studio",
    "Rayakottai Road print shop",
    "UPI photo printing app",
  ],
};

export const viewport: Viewport = {
  themeColor: THEME.bg,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative min-h-screen bg-bg text-ink antialiased selection:bg-accent/20 selection:text-ink">
        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl"
        >
          Skip to main content
        </a>

        {/* Ambient warm pastel aurora background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--surface)_0%,var(--bg)_65%,var(--bg-alt)_100%)]" />
          <div className="ambient-orb-a absolute -top-32 -left-20 h-[36rem] w-[36rem] rounded-full bg-orb-blush/40 blur-[130px]" />
          <div className="ambient-orb-b absolute top-[25%] -right-24 h-[34rem] w-[34rem] rounded-full bg-orb-peach/45 blur-[140px]" />
          <div className="ambient-orb-a absolute bottom-[-10rem] left-[15%] h-[38rem] w-[38rem] rounded-full bg-orb-mint/35 blur-[150px]" />
          <div className="ambient-orb-b absolute top-[55%] right-[20%] h-[28rem] w-[28rem] rounded-full bg-orb-lavender/35 blur-[140px]" />
          <div className="noise-overlay absolute inset-0" />
        </div>

        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
