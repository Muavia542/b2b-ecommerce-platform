export type Product = {
  id: string;
  slug: string;
  sku: string;
  tag: string;
  name: string;
  category: "restorative" | "diagnostic" | "surgical" | "orthodontic";
  categorySlug: string;
  title: string;
  price: number;
  metrics: string[];
  features: string[];
  attributes?: Record<string, string>;
  rating: number;
  reviews: number;
  images: { url: string; altText: string }[];
  description: string;
};

export const categories = [
  { slug: "all", label: "All" },
  { slug: "restorative", label: "Restorative" },
  { slug: "diagnostic", label: "Diagnostic" },
  { slug: "surgical", label: "Surgical" },
  { slug: "orthodontic", label: "Orthodontic" },
];

export const products: Product[] = [
  {
    id: "xt-900",
    slug: "xt-900",
    sku: "XT900-001",
    tag: "Flagship",
    name: "XT-900 Turbine",
    category: "surgical",
    categorySlug: "dental-surgery",
    title: "High-Speed Handpiece",
    price: 1299,
    metrics: ["420,000 RPM", "Ceramic Bearings", "Autoclave Ready"],
    features: ["Precision engineered for surgical speed", "Unmatched balance and control", "Titanium-alloy housing"],
    rating: 4.9,
    reviews: 342,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=XT-900+Turbine",
        altText: "XT-900 Turbine",
      },
    ],
    description:
      "A premium turbine designed for demanding clinical procedures, offering exceptional durability and consistency.",
  },
  {
    id: "ultrascan-3d",
    slug: "ultrascan-3d",
    sku: "US3D-002",
    tag: "New",
    name: "UltraScan 3D",
    category: "diagnostic",
    categorySlug: "dental-implant",
    title: "Intraoral Scanner",
    price: 8499,
    metrics: ["25 micron accuracy", "Full color capture", "AI-assisted"],
    features: ["Rapid scanning with ultra-fine detail", "Seamless implant integration", "Patient-friendly ergonomic design"],
    rating: 4.8,
    reviews: 189,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=UltraScan+3D",
        altText: "UltraScan 3D",
      },
    ],
    description:
      "An advanced scanner built to accelerate implant planning with crisp digital impressions and surgical clarity.",
  },
  {
    id: "implantpro-kit",
    slug: "implantpro-kit",
    sku: "IMPKIT-003",
    tag: "Pro",
    name: "ImplantPro Kit",
    category: "surgical",
    categorySlug: "dental-implant",
    title: "Complete Implant Set",
    price: 12199,
    metrics: ["Guided placement", "Sterile tray", "Precision drills"],
    features: ["Complete instrumentation for implant workflows", "Optimized for fast set-up", "Certified surgical grade"],
    rating: 4.7,
    reviews: 214,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=ImplantPro+Kit",
        altText: "ImplantPro Kit",
      },
    ],
    description:
      "A complete implant instrumentation kit that supports accurate placement and efficient operative flow.",
  },
  {
    id: "alignflex-wires",
    slug: "alignflex-wires",
    sku: "AFW-004",
    tag: "Elite",
    name: "AlignFlex Wires",
    category: "orthodontic",
    categorySlug: "orthodontic",
    title: "Premium Archwire",
    price: 429,
    metrics: ["Low-friction glide", "Alloy memory", "Clear finish"],
    features: ["Gentle tooth movement", "Predictable orthodontic force", "Smooth patient comfort"],
    rating: 4.8,
    reviews: 128,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=AlignFlex+Wires",
        altText: "AlignFlex Wires",
      },
    ],
    description:
      "High-performance archwires designed for accelerated orthodontic treatment with superior control.",
  },
  {
    id: "sonicscale-pro",
    slug: "sonicscale-pro",
    sku: "SSP-005",
    tag: "Advanced",
    name: "SonicScale Pro",
    category: "diagnostic",
    categorySlug: "dental-surgery",
    title: "Ultrasonic Scaler",
    price: 2199,
    metrics: ["Micro vibration", "Quiet operation", "Auto-spray"],
    features: ["Smooth plaque removal", "Minimal patient sensitivity", "High-efficiency water control"],
    rating: 4.6,
    reviews: 98,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=SonicScale+Pro",
        altText: "SonicScale Pro",
      },
    ],
    description:
      "A precision ultrasonic scaler engineered for consistent calculus removal and patient comfort.",
  },
  {
    id: "cbctmini-vision",
    slug: "cbctmini-vision",
    sku: "CBCT-006",
    tag: "Smart",
    name: "CBCTmini Vision",
    category: "diagnostic",
    categorySlug: "dental-implant",
    title: "Compact Imaging",
    price: 19950,
    metrics: ["3D volume scanning", "Low-dose capture", "Fast reconstruction"],
    features: ["High-resolution diagnostic imaging", "Compact clinic footprint", "Seamless treatment planning"],
    rating: 4.9,
    reviews: 73,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=CBCTmini+Vision",
        altText: "CBCTmini Vision",
      },
    ],
    description:
      "A compact CBCT system for accurate diagnostics and implant-ready 3D imaging in a small footprint.",
  },
  {
    id: "diamondcut-set",
    slug: "diamondcut-set",
    sku: "DCSET-007",
    tag: "Pro",
    name: "DiamondCut Set",
    category: "restorative",
    categorySlug: "dental-surgery",
    title: "Handpiece Set",
    price: 899,
    metrics: ["Precision burs", "Long-life diamonds", "Surgical grade"],
    features: ["Reliable restorative finishing", "Minimal heat transfer", "Smooth tactile feedback"],
    rating: 4.7,
    reviews: 157,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=DiamondCut+Set",
        altText: "DiamondCut Set",
      },
    ],
    description:
      "A restorative handpiece set engineered for precise cutting, polishing, and long-term reliability.",
  },
  {
    id: "clearbracket-elite",
    slug: "clearbracket-elite",
    sku: "CBE-008",
    tag: "Clear",
    name: "ClearBracket Elite",
    category: "orthodontic",
    categorySlug: "orthodontic",
    title: "Aesthetic Brackets",
    price: 1099,
    metrics: ["Low profile", "High bond strength", "Smooth finish"],
    features: ["Discrete patient-friendly design", "Reliable tooth movement", "Clinically tested"],
    rating: 4.8,
    reviews: 204,
    images: [
      {
        url: "https://via.placeholder.com/600x400/0f172a/00a3ff?text=ClearBracket+Elite",
        altText: "ClearBracket Elite",
      },
    ],
    description:
      "Aesthetic orthodontic brackets built for patient comfort and dependable alignment performance.",
  },
];

export const categoryData = [
  {
    slug: "dental-surgery",
    title: "Dental Surgery",
    description:
      "High-performance surgical instruments engineered for implant, extraction and restorative procedures.",
  },
  {
    slug: "dental-implant",
    title: "Dental Implant",
    description:
      "Precision systems and scanning tools designed to give implant workflows maximum confidence.",
  },
  {
    slug: "orthodontic",
    title: "Orthodontic",
    description:
      "Discrete, high-accuracy orthodontic solutions for modern aligners and fixed appliance cases.",
  },
];
