export type CategoryId =
  | "phone-cover"
  | "mug-print"
  | "key-chain"
  | "water-bottle-print"
  | "t-shirt-print"
  | "pillow-print"
  | "teddy-bear-print"
  | "custom-gift-items-print"
  | "photo-frames";

export type MaterialKey =
  | "glossy-polymer"
  | "matte-polymer"
  | "tempered-glass"
  | "glossy-ceramic"
  | "matte-ceramic"
  | "clear-acrylic"
  | "brushed-metal"
  | "natural-wood"
  | "soft-fabric"
  | "plush-fleece"
  | "satin-velvet";

export interface Finish {
  readonly id: string;
  readonly name: string;
  readonly shortDescription: string;
  readonly materialKey: MaterialKey;
  readonly swatchColor: string;
}

export interface MaterialSpec {
  readonly label: string;
  readonly value: string;
  readonly note?: string;
}

export interface ModelConfig {
  readonly proceduralKey: CategoryId;
  readonly glbPath?: string;
  readonly scale: number;
  readonly position: readonly [number, number, number];
  readonly rotation: readonly [number, number, number];
  readonly cameraDistance: number;
}

export interface Category {
  readonly id: CategoryId;
  readonly number: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly finishes: readonly Finish[];
  readonly materialSpecs: readonly MaterialSpec[];
  readonly printMethod: string;
  readonly sizeOptions: readonly string[];
  readonly modelConfig: ModelConfig;
  readonly accentColor: string;
  readonly badges: readonly string[];
}

export type SectionId =
  | "home"
  | "catalog"
  | "how-it-works"
  | "craftsmanship"
  | "store";

export interface NavLink {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export type PolicyId = "privacy" | "terms" | "shipping" | "contact";

export interface PolicySection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface PolicyDoc {
  readonly id: PolicyId;
  readonly title: string;
  readonly subtitle: string;
  readonly lastUpdated: string;
  readonly sections: readonly PolicySection[];
}

export interface PhoneBrandGroup {
  readonly brand: string;
  readonly models: readonly string[];
}

export interface MaterialPhysics {
  readonly color: string;
  readonly roughness: number;
  readonly metalness: number;
  readonly clearcoat: number;
  readonly clearcoatRoughness: number;
  readonly transmission: number;
  readonly thickness: number;
  readonly ior: number;
  readonly sheen: number;
  readonly sheenRoughness: number;
  readonly sheenColor: string;
}

export interface MaterialProfile {
  readonly key: MaterialKey;
  readonly name: string;
  readonly groupLabel: string;
  readonly summary: string;
  readonly surfaceFeel: string;
  readonly swatchGradient: string;
  readonly physics: MaterialPhysics;
  readonly specs: readonly MaterialSpec[];
}

export interface SiteConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly shortDescription: string;
  readonly legalEntityName: string;
  readonly gstin: string;
  readonly supportPhone: string;
  readonly supportEmail: string;
  readonly supportHours: string;
  readonly grievanceOfficerName: string;
  readonly store: {
    readonly name: string;
    readonly addressLines: readonly string[];
    readonly fullAddress: string;
    readonly googleMapsUrl: string;
    readonly hours: string;
    readonly pickupReadyWindow: string;
    readonly pickupInstructions: readonly string[];
  };
  readonly shipping: {
    readonly coverage: string;
    readonly dispatchWindow: string;
    readonly tamilNaduDeliveryWindow: string;
    readonly panIndiaDeliveryWindow: string;
    readonly trackingNote: string;
  };
  readonly appLinks: {
    readonly playStoreUrl: string;
    readonly appStoreUrl: string;
  };
  readonly navLinks: readonly NavLink[];
}
