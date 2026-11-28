import type { Category } from "@/types";

/**
 * Exact 9-category catalog in required order.
 * glbPath is undefined by default to eliminate 404 requests.
 * Use the developer "?dev=1" exporter in Quick Preview to generate real .glb files
 * into public/models/ when desired.
 */
export const CATEGORIES: readonly Category[] = [
  {
    id: "phone-cover",
    number: "01",
    name: "Phone Cover",
    tagline: "Custom photo phone cases in glossy, matte, and glass finishes",
    description:
      "Edge-wrapped or glass-backed custom cases precision-cut for popular Apple, Samsung, OnePlus, Xiaomi, Vivo, and Realme models in India.",
    finishes: [
      {
        id: "phone-glossy",
        name: "Glossy",
        shortDescription: "Vibrant mirror-shine hard shell",
        materialKey: "glossy-polymer",
        swatchColor: "#B4452F",
      },
      {
        id: "phone-matte",
        name: "Matte",
        shortDescription: "Anti-glare soft-touch polymer",
        materialKey: "matte-polymer",
        swatchColor: "#64748b",
      },
      {
        id: "phone-glass",
        name: "Glass",
        shortDescription: "9H-style optical tempered glass back",
        materialKey: "tempered-glass",
        swatchColor: "#1F6F6B",
      },
    ],
    materialSpecs: [
      {
        label: "Base Material",
        value: "Polycarbonate shell / TPU bumper / Tempered glass back",
      },
      {
        label: "Print Method",
        value: "3D Vacuum Sublimation & UV Flatbed",
        note: "Scratch-resistant ink cure",
      },
      {
        label: "Camera & Port Fit",
        value: "Raised camera bezel & tactile button cutouts",
      },
      {
        label: "Care",
        value: "Wipe with a soft damp cloth; avoid harsh alcohol solvents",
      },
    ],
    printMethod: "3D Heat Sublimation / UV Cure",
    sizeOptions: ["150+ Supported Phone Moulds"],
    modelConfig: {
      proceduralKey: "phone-cover",
      glbPath: "/models/phone-cover.glb",
      scale: 10.5,
      position: [0, 0, 0],
      rotation: [0.08, -0.35, 0.04],
      cameraDistance: 3.1,
    },
    accentColor: "#B4452F",
    badges: ["3 Finishes", "Raised Camera Lip"],
  },
  {
    id: "mug-print",
    number: "02",
    name: "Mug Print",
    tagline: "Ceramic and magic heat-reveal photo mugs",
    description:
      "Morning rituals made personal—choose crisp glossy white stoneware or thermochromic magic mugs that reveal your photo when hot tea or coffee is poured.",
    finishes: [
      {
        id: "mug-ceramic",
        name: "Glossy Ceramic",
        shortDescription: "Crisp glazed stoneware wrap-around finish",
        materialKey: "glossy-ceramic",
        swatchColor: "#F5F3ED",
      },
      {
        id: "mug-magic",
        name: "Magic Heat-Reveal",
        shortDescription: "Stealth matte coat reveals on hot beverage pour",
        materialKey: "matte-ceramic",
        swatchColor: "#352F27",
      },
    ],
    materialSpecs: [
      {
        label: "Base Material",
        value: "AAA-grade sublimation ceramic (325 ml / 11 oz standard)",
      },
      {
        label: "Print Area",
        value: "Panoramic wrap (~20 cm x 9.5 cm) around C-handle",
      },
      {
        label: "Microwave & Wash",
        value: "Hand-wash recommended for magic coat; standard glaze is microwave-friendly",
      },
    ],
    printMethod: "High-Pressure Cylindrical Dye-Sublimation",
    sizeOptions: ["325 ml (11 oz) Classic", "Magic Black Reveal", "Inner-Color Trim"],
    modelConfig: {
      proceduralKey: "mug-print",
      glbPath: "/models/aarav_mug.glb",
      scale: 10,
      position: [0, -0.05, 0],
      rotation: [0.12, -0.45, 0],
      cameraDistance: 3.2,
    },
    accentColor: "#D9A441",
    badges: ["Magic Reveal", "Panoramic Wrap"],
  },
  {
    id: "key-chain",
    number: "03",
    name: "Key Chain",
    tagline: "Acrylic, metal, and wooden custom photo keychains",
    description:
      "Pocket-sized memories built for daily keys and backpacks, finished in diamond-cut clear acrylic, brushed metal, or warm engraved wood.",
    finishes: [
      {
        id: "keychain-acrylic",
        name: "Clear Acrylic",
        shortDescription: "Crystal-clear optical block with polished edge",
        materialKey: "clear-acrylic",
        swatchColor: "#1F6F6B",
      },
      {
        id: "keychain-metal",
        name: "Brushed Metal",
        shortDescription: "Weighted alloy with metallic brushed sheen",
        materialKey: "brushed-metal",
        swatchColor: "#94a3b8",
      },
      {
        id: "keychain-wood",
        name: "Natural Wood",
        shortDescription: "Warm timber grain with protective satin seal",
        materialKey: "natural-wood",
        swatchColor: "#9A6B41",
      },
    ],
    materialSpecs: [
      {
        label: "Base Material",
        value: "Cast acrylic / brushed zinc-steel alloy / sealed MDF wood",
      },
      {
        label: "Hardware",
        value: "Stainless split ring with swivel clasp",
      },
      {
        label: "Print Options",
        value: "Single or double-sided print; custom die-cut shapes",
      },
    ],
    printMethod: "UV Flatbed / Heat Sublimation Transfer",
    sizeOptions: ["Square", "Round", "Heart", "Rectangle Tag"],
    modelConfig: {
      proceduralKey: "key-chain",
      glbPath: undefined,
      scale: 1.15,
      position: [0, -0.05, 0],
      rotation: [0.05, -0.25, 0.06],
      cameraDistance: 3.0,
    },
    accentColor: "#1F6F6B",
    badges: ["Double-Sided Option", "Pocket Keepsake"],
  },
  {
    id: "water-bottle-print",
    number: "04",
    name: "Water Bottle Print",
    tagline: "Insulated stainless steel and sipper photo bottles",
    description:
      "Everyday hydration personalized with crisp rotary photo prints—ideal for school, gym, office desks, and travel gifting.",
    finishes: [
      {
        id: "bottle-steel",
        name: "Brushed Steel",
        shortDescription: "Metallic silver grain under vivid photo ink",
        materialKey: "brushed-metal",
        swatchColor: "#A39E93",
      },
      {
        id: "bottle-gloss",
        name: "Gloss White Coat",
        shortDescription: "Bright enamel base for high-contrast colors",
        materialKey: "glossy-ceramic",
        swatchColor: "#FAF7F2",
      },
      {
        id: "bottle-matte",
        name: "Matte Powder Coat",
        shortDescription: "Low-glare tactile outdoor grip finish",
        materialKey: "matte-polymer",
        swatchColor: "#475569",
      },
    ],
    materialSpecs: [
      {
        label: "Base Material",
        value: "Food-grade stainless steel / aluminum sipper",
      },
      {
        label: "Cap Style",
        value: "Leak-resistant screw cap or flip-straw sipper lid",
      },
      {
        label: "Care",
        value: "Hand-wash with mild soap; not for freezer or dishwasher",
      },
    ],
    printMethod: "Rotary Heat Sublimation / 360° UV Cylinder",
    sizeOptions: ["600 ml Sipper", "750 ml Insulated Flask"],
    modelConfig: {
      proceduralKey: "water-bottle-print",
      glbPath: undefined,
      scale: 1.0,
      position: [0, -0.05, 0],
      rotation: [0.08, -0.3, 0],
      cameraDistance: 3.4,
    },
    accentColor: "#3B82F6",
    badges: ["Stainless Body", "Leak-Resistant Cap"],
  },
  {
    id: "t-shirt-print",
    number: "05",
    name: "T-Shirt Print",
    tagline: "Custom photo and graphic cotton / dry-fit t-shirts",
    description:
      "Wearable memories printed with soft-hand inks on breathable combed cotton or athletic dry-fit fabric.",
    finishes: [
      {
        id: "tee-cotton",
        name: "Combed Cotton",
        shortDescription: "Soft everyday breathable 180 GSM natural weave",
        materialKey: "soft-fabric",
        swatchColor: "#EAE5DB",
      },
      {
        id: "tee-dryfit",
        name: "Sublimation Dry-Fit",
        shortDescription: "Lightweight athletic moisture-wicking weave",
        materialKey: "soft-fabric",
        swatchColor: "#4E73DF",
      },
    ],
    materialSpecs: [
      {
        label: "Fabric Weight",
        value: "180 GSM combed cotton / 160 GSM micro-dry-fit",
      },
      {
        label: "Print Area",
        value: "Front chest, full A4/A3 front, or back graphic",
      },
      {
        label: "Wash Care",
        value: "Machine wash cold inside-out; do not iron directly on print",
      },
    ],
    printMethod: "DTF (Direct-to-Film) & Dye-Sublimation",
    sizeOptions: ["XS", "S", "M", "L", "XL", "XXL", "Kids Sizes"],
    modelConfig: {
      proceduralKey: "t-shirt-print",
      glbPath: undefined,
      scale: 1.05,
      position: [0, 0, 0],
      rotation: [0.06, -0.22, 0],
      cameraDistance: 3.3,
    },
    accentColor: "#6366F1",
    badges: ["Cotton & Dry-Fit", "Soft-Hand Print"],
  },
  {
    id: "pillow-print",
    number: "06",
    name: "Pillow Print",
    tagline: "Soft satin, velvet, and sequin magic photo cushions",
    description:
      "Cozy keepsake cushions with edge-to-edge photo vibrancy—choose silky satin, plush velvet, or interactive magic sequins.",
    finishes: [
      {
        id: "pillow-satin",
        name: "Satin & Velvet",
        shortDescription: "Lustrous soft-sheen cushion cover with piping",
        materialKey: "satin-velvet",
        swatchColor: "#B4452F",
      },
      {
        id: "pillow-sequin",
        name: "Magic Sequin",
        shortDescription: "Swipe sequins back and forth to reveal photo",
        materialKey: "matte-polymer",
        swatchColor: "#D4A373",
      },
      {
        id: "pillow-fleece",
        name: "Fur / Plush",
        shortDescription: "Extra-cozy tactile border cushion",
        materialKey: "plush-fleece",
        swatchColor: "#F4A261",
      },
    ],
    materialSpecs: [
      {
        label: "Fabric & Filler",
        value: "Satin/velvet cover with vacuum-packed hollow-fiber filler",
      },
      {
        label: "Shapes",
        value: "Square (12x12, 16x16 in) & Heart shape",
      },
      {
        label: "Care",
        value: "Removable concealed zip cover; gentle cold hand-wash",
      },
    ],
    printMethod: "Full-Bleed Heat Dye-Sublimation",
    sizeOptions: ["12 x 12 in Square", "16 x 16 in Square", "Heart Cushion"],
    modelConfig: {
      proceduralKey: "pillow-print",
      glbPath: "/models/aarav_pillow.glb",
      scale: 6,
      position: [0, 0, 0],
      rotation: [0.1, -0.32, 0],
      cameraDistance: 3.1,
    },
    accentColor: "#B4452F",
    badges: ["Magic Sequin", "Filler Included"],
  },
  {
    id: "teddy-bear-print",
    number: "07",
    name: "Teddy Bear Print",
    tagline: "Plush teddy bears wearing custom photo-printed mini t-shirts",
    description:
      "Huggable soft plush bears dressed in a crisp custom-printed mini t-shirt featuring your favorite photo, date, or anniversary message.",
    finishes: [
      {
        id: "teddy-honey",
        name: "Honey Caramel Plush",
        shortDescription: "Warm golden-honey fur + custom white tee",
        materialKey: "plush-fleece",
        swatchColor: "#B5763A",
      },
      {
        id: "teddy-cream",
        name: "Ivory Cream Plush",
        shortDescription: "Soft cream fleece + custom white tee",
        materialKey: "soft-fabric",
        swatchColor: "#FDF0D5",
      },
    ],
    materialSpecs: [
      {
        label: "Plush Material",
        value: "Velvety faux-fur polyester with soft PP cotton fill",
      },
      {
        label: "Mini T-Shirt",
        value: "Removable printable tee with crisp photo chest print",
      },
      {
        label: "Care",
        value: "Surface clean plush; hand-wash printed mini t-shirt",
      },
    ],
    printMethod: "Sublimation Printed Mini T-Shirt",
    sizeOptions: ["Medium Plush (~25 cm)", "Large Plush (~35 cm)"],
    modelConfig: {
      proceduralKey: "teddy-bear-print",
      glbPath: "/models/aarav_teddy.glb",
      scale: 8,
      position: [0, -0.1, 0],
      rotation: [0.06, -0.28, 0],
      cameraDistance: 3.4,
    },
    accentColor: "#B5763A",
    badges: ["Custom Mini-Tee", "Gift Favorite"],
  },
  {
    id: "custom-gift-items-print",
    number: "08",
    name: "Custom Gift Items Print",
    tagline: "Personalized plaques, clocks, lamps, and curated gift combos",
    description:
      "Statement keepsakes for weddings, housewarmings, and milestones—from crystal-clear acrylic plaques and photo wall clocks to warm LED lamps and gift boxes.",
    finishes: [
      {
        id: "gift-acrylic",
        name: "Optical Acrylic Plaque",
        shortDescription: "Edge-lit look with crisp UV reverse print",
        materialKey: "clear-acrylic",
        swatchColor: "#1F6F6B",
      },
      {
        id: "gift-wood",
        name: "Warm Wood & Clock",
        shortDescription: "Engraved/printed wood plaque or live clock",
        materialKey: "natural-wood",
        swatchColor: "#8D5B4C",
      },
      {
        id: "gift-metal",
        name: "Metallic Award Plate",
        shortDescription: "Brushed gold/silver metallic plaque finish",
        materialKey: "brushed-metal",
        swatchColor: "#B0A8A0",
      },
    ],
    materialSpecs: [
      {
        label: "Product Range",
        value: "Tabletop plaques, custom photo clocks, LED lamps & gift hampers",
      },
      {
        label: "Print Method",
        value: "UV Flatbed, Laser Engraving & Sublimation",
      },
      {
        label: "Packaging",
        value: "Protective foam-cushioned gift-ready box",
      },
    ],
    printMethod: "UV Flatbed + Laser Etching",
    sizeOptions: ["Acrylic Plaque", "Photo Wall Clock", "LED Photo Lamp", "Gift Combo"],
    modelConfig: {
      proceduralKey: "custom-gift-items-print",
      glbPath: undefined,
      scale: 1.0,
      position: [0, -0.05, 0],
      rotation: [0.08, -0.32, 0],
      cameraDistance: 3.3,
    },
    accentColor: "#8D5B4C",
    badges: ["Clocks & Lamps", "Gift Combos"],
  },
  {
    id: "photo-frames",
    number: "09",
    name: "Photo Frames",
    tagline: "Wooden, acrylic, and tabletop / wall-mount custom photo frames",
    description:
      "Gallery-grade photo prints mounted in clean wooden or crystal acrylic frames—ready to stand on a bedside table or hang on your living room wall.",
    finishes: [
      {
        id: "frame-wood",
        name: "Classic Wood",
        shortDescription: "Warm matte timber moulding with grain texture",
        materialKey: "natural-wood",
        swatchColor: "#8B5A2B",
      },
      {
        id: "frame-acrylic",
        name: "Floating Acrylic",
        shortDescription: "Modern transparent border with optical depth",
        materialKey: "clear-acrylic",
        swatchColor: "#4A7C59",
      },
      {
        id: "frame-matte",
        name: "Matte Gallery Charcoal",
        shortDescription: "Minimalist studio matte charcoal moulding",
        materialKey: "matte-polymer",
        swatchColor: "#352F27",
      },
    ],
    materialSpecs: [
      {
        label: "Print Paper",
        value: "Archival satin / lustre photographic print",
      },
      {
        label: "Mounting",
        value: "Dual easel stand (small sizes) & wall-hang hook",
      },
      {
        label: "Front Glazing",
        value: "Shatter-resistant optical clear layer with reflections",
      },
    ],
    printMethod: "High-Resolution Photo Inkjet + Protective Lamination",
    sizeOptions: ["6 x 8 in", "8 x 12 in (A4)", "12 x 18 in", "Collage Frame"],
    modelConfig: {
      proceduralKey: "photo-frames",
      glbPath: "models/aarav_frame.glb",
      scale: 8.5,
      position: [0, 0, 0],
      rotation: [0.06, -0.28, 0],
      cameraDistance: 3.3,
    },
    accentColor: "#4A7C59",
    badges: ["Tabletop & Wall", "Shatter-Safe Front"],
  },
] as const;
