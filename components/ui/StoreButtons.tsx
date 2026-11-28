import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

interface StoreButtonsProps {
  className?: string;
  compact?: boolean;
}

function isPlaceholderUrl(url: string): boolean {
  return url.startsWith("[[") && url.endsWith("]]");
}

/**
 * Custom accessible Play Store and App Store download buttons.
 * Solid --text (charcoal) with white text for AA contrast on dark fill.
 * Google Play brand mark colors kept for logo fidelity.
 */
export function StoreButtons({ className, compact = false }: StoreButtonsProps) {
  const playHref = isPlaceholderUrl(SITE_CONFIG.appLinks.playStoreUrl)
    ? "#get-app-notice"
    : SITE_CONFIG.appLinks.playStoreUrl;
  const appHref = isPlaceholderUrl(SITE_CONFIG.appLinks.appStoreUrl)
    ? "#get-app-notice"
    : SITE_CONFIG.appLinks.appStoreUrl;

  const isPlayExternal = !playHref.startsWith("#");
  const isAppExternal = !appHref.startsWith("#");

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={playHref}
        target={isPlayExternal ? "_blank" : undefined}
        rel={isPlayExternal ? "noopener noreferrer" : undefined}
        data-placeholder-url={SITE_CONFIG.appLinks.playStoreUrl}
        aria-label="Get Soul Print on Google Play"
        className={cn(
          "group inline-flex items-center gap-3 rounded-2xl border border-ink/20 bg-ink text-left text-white shadow-md transition hover:bg-ink-muted hover:shadow-lg active:scale-[0.98]",
          compact ? "px-4 py-2.5" : "px-5 py-3"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0"
          aria-hidden="true"
        >
          <path
            fill="#34A853"
            d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2l-.1.1z"
          />
          <path
            fill="#FBBC04"
            d="M16.1 15.6l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.1l-3.7 2.1h-.1z"
          />
          <path
            fill="#EA4335"
            d="M16.2 15.5L13 12.4 3.6 21.7c.3.4.9.4 1.6 0l11-6.2z"
          />
          <path
            fill="#4285F4"
            d="M16.2 9.2L5.2 3c-.7-.4-1.3-.3-1.6 0l9.4 9.4 3.2-3.2z"
          />
        </svg>
        <span className="leading-tight">
          {/* Assumption: use milk bg tone (not opacity) for secondary label on charcoal */}
          <span className="block text-[11px] font-medium tracking-wider text-bg uppercase">
            Get it on
          </span>
          <span className="block text-sm font-bold text-white sm:text-base">
            Google Play
          </span>
        </span>
      </a>

      <a
        href={appHref}
        target={isAppExternal ? "_blank" : undefined}
        rel={isAppExternal ? "noopener noreferrer" : undefined}
        data-placeholder-url={SITE_CONFIG.appLinks.appStoreUrl}
        aria-label="Download Soul Print on the App Store"
        className={cn(
          "group inline-flex items-center gap-3 rounded-2xl border border-ink/20 bg-ink text-left text-white shadow-md transition hover:bg-ink-muted hover:shadow-lg active:scale-[0.98]",
          compact ? "px-4 py-2.5" : "px-5 py-3"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0 fill-white"
          aria-hidden="true"
        >
          <path d="M16.36 12.7c-.02-2.16 1.76-3.2 1.84-3.25-1-1.47-2.57-1.67-3.12-1.69-1.32-.14-2.6.79-3.27.79-.68 0-1.72-.77-2.83-.75-1.45.02-2.8.85-3.54 2.15-1.52 2.63-.39 6.53 1.08 8.66.72 1.04 1.58 2.21 2.71 2.17 1.09-.04 1.5-.71 2.82-.71 1.31 0 1.68.71 2.83.68 1.17-.02 1.91-1.06 2.62-2.11.83-1.21 1.17-2.38 1.19-2.44-.03-.01-2.29-.88-2.31-3.51zm-2.14-6.3c.6-.73 1-1.74.89-2.75-.86.03-1.91.57-2.53 1.3-.55.64-1.04 1.67-.91 2.66.96.08 1.95-.49 2.55-1.21z" />
        </svg>
        <span className="leading-tight">
          <span className="block text-[11px] font-medium tracking-wider text-bg uppercase">
            Download on the
          </span>
          <span className="block text-sm font-bold text-white sm:text-base">
            App Store
          </span>
        </span>
      </a>
    </div>
  );
}
