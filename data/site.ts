import type { SiteConfig } from "@/types";

const FULL_ADDRESS =
  "Near Tata Electronics, Thimjepalli, Rayakottai Road, Krishnagiri District, Tamil Nadu - 635113";

/**
 * Single source of truth for brand copy, studio address, app store links,
 * and editable operational placeholders.
 *
 * Replace every [[PLACEHOLDER]] token before production launch.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: "Soul Print",
  tagline: "Turn memories into things you can hold.",
  shortDescription:
    "Custom photo gifts crafted at our Rayakottai Road print studio—upload from your phone, pay seamlessly with UPI, and pick up locally or ship anywhere in India.",
  legalEntityName: "[[LEGAL_ENTITY_NAME]]",
  gstin: "[[GSTIN_IF_APPLICABLE]]",
  supportPhone: "[[SUPPORT_PHONE]]",
  supportEmail: "[[SUPPORT_EMAIL]]",
  supportHours: "[[STORE_HOURS]]",
  grievanceOfficerName: "[[GRIEVANCE_OFFICER_NAME]]",
  store: {
    name: "Soul Print Flagship Studio (Rayakottai Road)",
    addressLines: [
      "Near Tata Electronics, Thimjepalli",
      "Rayakottai Road, Krishnagiri District",
      "Tamil Nadu - 635113",
    ],
    fullAddress: FULL_ADDRESS,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `Soul Print, ${FULL_ADDRESS}`
    )}`,
    hours: "[[STORE_HOURS]]",
    pickupReadyWindow: "[[LOCAL_PICKUP_READY_WINDOW]]",
    pickupInstructions: [
      "Place your order in the Soul Print app and select Local Studio Pickup at checkout.",
      "Receive an in-app ready notification once your print passes our studio quality check.",
      "Show your order code at the Rayakottai Road counter for instant handover with zero shipping fee.",
    ],
  },
  shipping: {
    coverage: "All-India Doorstep Delivery (28+ States & Union Territories)",
    dispatchWindow: "[[DISPATCH_TIMEFRAME]]",
    tamilNaduDeliveryWindow: "[[TAMIL_NADU_DELIVERY_WINDOW]]",
    panIndiaDeliveryWindow: "[[PAN_INDIA_DELIVERY_WINDOW]]",
    trackingNote:
      "Live courier tracking link shared inside the app as soon as your parcel leaves our Krishnagiri studio.",
  },
  appLinks: {
    playStoreUrl: "[[PLAY_STORE_URL]]",
    appStoreUrl: "[[APP_STORE_URL]]",
  },
  navLinks: [
    { id: "catalog", label: "Catalog", href: "#catalog" },
    { id: "how-it-works", label: "How It Works", href: "#how-it-works" },
    { id: "craftsmanship", label: "Craftsmanship", href: "#craftsmanship" },
    { id: "store", label: "Store", href: "#store" },
  ],
} as const;
