export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductHeroContent = {
  slug: string;
  eyebrow: string;
  title: string;
  model: string;
  image: string;
  specs: [ProductSpec, ProductSpec, ProductSpec, ProductSpec];
  features: string[];
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200";

const LASER: ProductHeroContent = {
  slug: "laser-distance-sensor-series-x",
  eyebrow: "Series X • Distance measurement",
  title: "Laser Distance Sensor - Series X",
  model: "Model: AA-LDX-2024-PRO",
  image:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200",
  specs: [
    { label: "Operating range", value: "0.1 - 100m" },
    { label: "Accuracy", value: "±1.0 mm" },
    { label: "Protection", value: "IP67 rated" },
    { label: "Interface", value: "IO-Link / RS485" },
  ],
  features: [
    "Time-of-flight technology for high-speed dynamic measurement.",
    "Stable detection regardless of surface color or texture.",
    "Compact aluminum housing optimized for space-critical robotics.",
  ],
};

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

function fallbackHero(slug: string): ProductHeroContent {
  return {
    slug,
    eyebrow: "Industrial • Automation",
    title: titleFromSlug(slug),
    model: `Model: AA-${slug.replace(/-/g, "").slice(0, 10).toUpperCase()}-GEN`,
    image: DEFAULT_IMAGE,
    specs: [
      { label: "Operating range", value: "Per datasheet" },
      { label: "Accuracy", value: "Per datasheet" },
      { label: "Protection", value: "IP67 (typ.)" },
      { label: "Interface", value: "IO-Link / Ethernet" },
    ],
    features: [
      "Engineered for reliable operation in demanding industrial environments.",
      "Backed by application support and commissioning assistance from Arihant.",
      "Compatible with modern control architectures and diagnostics.",
    ],
  };
}

const OVERRIDES: Record<string, ProductHeroContent> = {
  [LASER.slug]: LASER,
};

export function getProductHero(slug: string): ProductHeroContent | null {
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) return null;
  const key = slug.toLowerCase();
  if (OVERRIDES[key]) return OVERRIDES[key];
  return fallbackHero(key);
}

export type TechSpecRow = { label: string; value: string };

export type AdvancedTechItem = {
  title: string;
  value: string;
  accent: "green" | "blue" | "amber";
};

export type DocumentLink = {
  label: string;
  kind: "pdf" | "cad" | "cert";
  href: string;
};

export type ProductDetailBody = {
  overview: string[];
  techTable: TechSpecRow[];
  advancedTech: AdvancedTechItem[];
  documents: DocumentLink[];
};

const LASER_BODY: ProductDetailBody = {
  overview: [
    "The Arihant Automation Series X laser distance sensor delivers non-contact measurement with millimetre-class repeatability for high-speed production and logistics lines. Its time-of-flight core is tuned for challenging targets—including dark, glossy, and angled surfaces—while keeping commissioning straightforward with guided teach and IO-Link parameterization.",
    "Designed for 24/7 industrial duty, Series X pairs robust environmental sealing with low power draw and flexible electrical interfaces. Typical applications include roll diameter monitoring, stacker height control, overhead crane anti-collision, and high-bay storage profiling where fast sampling and stable readings matter most.",
  ],
  techTable: [
    { label: "Light source", value: "Red laser (655 nm)" },
    { label: "Laser class", value: "Class 2 (IEC 60825-1)" },
    { label: "Supply voltage", value: "10 - 30 V DC" },
    { label: "Power consumption", value: "< 1.5 W" },
    { label: "Response time", value: "0.33 ms (adjustable)" },
    { label: "Ambient temperature", value: "-10°C to +50°C" },
    { label: "Housing material", value: "Die-cast zinc / glass lens" },
  ],
  advancedTech: [
    {
      title: "Analog output",
      value: "4…20 mA / 0…10 V scalable",
      accent: "green",
    },
    {
      title: "Repeatability",
      value: "0.2 mm at 50 m distance",
      accent: "blue",
    },
    {
      title: "Sampling rate",
      value: "Up to 3.0 kHz",
      accent: "amber",
    },
  ],
  documents: [
    { label: "User manual (EN)", kind: "pdf", href: "#" },
    { label: "CAD drawings (STEP)", kind: "cad", href: "#" },
    { label: "CE certificates", kind: "cert", href: "#" },
  ],
};

function fallbackBody(title: string): ProductDetailBody {
  return {
    overview: [
      `${title} is part of the Arihant Automation portfolio of industrial components selected for reliability in harsh plant environments. Specifications and integration guidance are available from our applications team.`,
      "For exact electrical, mechanical, and environmental ratings, refer to the factory datasheet. We support proof-of-concept trials, panel integration, and on-site commissioning where required.",
    ],
    techTable: [
      { label: "Product family", value: title },
      { label: "Supply voltage", value: "See datasheet" },
      { label: "Protection", value: "IP67 (typical)" },
      { label: "Interface", value: "IO-Link / Ethernet" },
      { label: "Operating temperature", value: "-20°C to +60°C" },
    ],
    advancedTech: [
      {
        title: "Diagnostics",
        value: "Process data + device status over IO-Link",
        accent: "green",
      },
      {
        title: "Integration",
        value: "PLC libraries and sample projects available",
        accent: "blue",
      },
      {
        title: "Support",
        value: "Application engineering and field assistance",
        accent: "amber",
      },
    ],
    documents: [
      { label: "Datasheet (PDF)", kind: "pdf", href: "#" },
      { label: "CAD outline (STEP)", kind: "cad", href: "#" },
      { label: "Declarations of conformity", kind: "cert", href: "#" },
    ],
  };
}

const BODY_OVERRIDES: Record<string, ProductDetailBody> = {
  [LASER.slug]: LASER_BODY,
};

export function getProductBody(slug: string): ProductDetailBody {
  const key = slug.toLowerCase();
  if (BODY_OVERRIDES[key]) return BODY_OVERRIDES[key];
  return fallbackBody(titleFromSlug(key));
}

export type RelatedProduct = {
  href: string;
  image: string;
  category: string;
  title: string;
  description: string;
};

const LASER_RELATED: RelatedProduct[] = [
  {
    href: "/products/s1",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Sensors",
    title: "Mini-Laser Series Y",
    description: "Ultra-compact 30 m range sensor with integrated display.",
  },
  {
    href: "/products/t2",
    image:
      "https://images.unsplash.com/photo-1551232864-3f089d6033d5?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Accessories",
    title: "High-Reflect Target Tape",
    description: "Extended range target stickers for Series X sensors.",
  },
  {
    href: "/products/t3",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae3ab8?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Hardware",
    title: "3D Adjustment Bracket",
    description: "Fine-tuning mounting kit for precise laser alignment.",
  },
  {
    href: "/products/t4",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Cabling",
    title: "M12 Connection Cable",
    description: "5-pin shielded cable for noise-free data transmission.",
  },
];

const RELATED_POOL: RelatedProduct[] = [
  {
    href: "/products/laser-distance-sensor-series-x",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Sensors",
    title: "Laser Distance Sensor — Series X",
    description: "TOF measurement with IO-Link and rugged IP67 housing.",
  },
  {
    href: "/products/vision-pro",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Sensors",
    title: "Elite Vision Pro 4000",
    description: "High-speed vision with on-device AI for defect checks.",
  },
  {
    href: "/products/s2",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Sensors",
    title: "Inductive Proximity Pack",
    description: "Weld-field immunity with IO-Link diagnostics.",
  },
  {
    href: "/products/d2",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae3ab8?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Drives",
    title: "Servo Axis Package SA7",
    description: "Multi-axis sync with absolute encoders.",
  },
  {
    href: "/products/p1",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600&h=600",
    category: "PLC",
    title: "Compact PLC CPU S7-class",
    description: "Deterministic scan and integrated motion.",
  },
  {
    href: "/products/f1",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c466c6e9189?auto=format&fit=crop&q=80&w=600&h=600",
    category: "Instruments",
    title: "Pressure Transmitter PT100",
    description: "SIL-rated process transmitter with HART.",
  },
];

const RELATED_OVERRIDES: Record<string, RelatedProduct[]> = {
  [LASER.slug]: LASER_RELATED,
};

export function getRelatedProducts(slug: string): RelatedProduct[] {
  const key = slug.toLowerCase();
  if (RELATED_OVERRIDES[key]) return RELATED_OVERRIDES[key];
  const filtered = RELATED_POOL.filter((item) => {
    const itemSlug = item.href.replace(/^\/products\//, "");
    return itemSlug !== key;
  });
  if (filtered.length >= 4) return filtered.slice(0, 4);
  const seen = new Set(filtered.map((i) => i.href));
  const padded = [...filtered, ...RELATED_POOL.filter((i) => !seen.has(i.href))];
  return padded.slice(0, 4);
}

/** Static routes for common catalog ids + demo laser slug */
export const PRODUCT_SLUGS = [
  "laser-distance-sensor-series-x",
  "vision-pro",
  "s1",
  "s2",
  "s3",
  "s4",
  "drive-featured",
  "d1",
  "d2",
  "d3",
  "d4",
  "plc-featured",
  "p1",
  "p2",
  "p3",
  "p4",
  "field-featured",
  "f1",
  "f2",
  "f3",
  "f4",
  "tools-featured",
  "t1",
  "t2",
  "t3",
  "t4",
] as const;
