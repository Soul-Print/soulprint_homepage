import type { PhoneBrandGroup } from "@/types";

/**
 * Representative popular phone models sold in India across major brands.
 *
 * IMPORTANT: Verify every model against the Rayakottai Road studio's actual
 * polycarbonate/glass case mould inventory before publishing.
 */
export const PHONE_BRAND_GROUPS: readonly PhoneBrandGroup[] = [
  {
    brand: "Apple iPhone",
    models: [
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16 Plus",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14",
      "iPhone 13",
      "iPhone 12",
      "iPhone 11",
    ],
  },
  {
    brand: "Samsung Galaxy",
    models: [
      "Galaxy S24 Ultra",
      "Galaxy S24+",
      "Galaxy S24",
      "Galaxy S23 Ultra",
      "Galaxy S23 FE",
      "Galaxy A55 5G",
      "Galaxy A35 5G",
      "Galaxy A15 5G",
      "Galaxy M35 5G",
      "Galaxy M34 5G",
      "Galaxy F55 5G",
      "Galaxy F15 5G",
    ],
  },
  {
    brand: "OnePlus",
    models: [
      "OnePlus 13",
      "OnePlus 12",
      "OnePlus 12R",
      "OnePlus 11",
      "OnePlus 11R",
      "OnePlus Nord 4",
      "OnePlus Nord CE 4",
      "OnePlus Nord CE 4 Lite",
      "OnePlus Nord CE 3",
      "OnePlus Nord 3",
    ],
  },
  {
    brand: "Xiaomi & Redmi",
    models: [
      "Xiaomi 14",
      "Xiaomi 14 Civi",
      "Redmi Note 14 Pro+ 5G",
      "Redmi Note 14 Pro 5G",
      "Redmi Note 13 Pro+ 5G",
      "Redmi Note 13 Pro 5G",
      "Redmi Note 13 5G",
      "Redmi 13 5G",
      "Redmi 12 5G",
      "POCO X6 Pro",
      "POCO F6",
    ],
  },
  {
    brand: "Vivo & iQOO",
    models: [
      "Vivo V40 Pro",
      "Vivo V40",
      "Vivo V30 Pro",
      "Vivo V30",
      "Vivo T3 5G",
      "Vivo T3x 5G",
      "Vivo Y200 5G",
      "iQOO Neo 9 Pro",
      "iQOO Z9 5G",
      "iQOO Z9x 5G",
    ],
  },
  {
    brand: "Realme & Nothing",
    models: [
      "Realme 13 Pro+ 5G",
      "Realme 13 Pro 5G",
      "Realme Narzo 70 Pro 5G",
      "Realme P1 5G",
      "Realme 12x 5G",
      "Nothing Phone (2a)",
      "Nothing Phone (2)",
      "CMF Phone 1",
    ],
  },
  {
    brand: "Google Pixel & Motorola",
    models: [
      "Pixel 9 Pro",
      "Pixel 9",
      "Pixel 8a",
      "Pixel 8",
      "Pixel 7a",
      "Motorola Edge 50 Pro",
      "Motorola Edge 50 Fusion",
      "Moto G85 5G",
    ],
  },
] as const;
