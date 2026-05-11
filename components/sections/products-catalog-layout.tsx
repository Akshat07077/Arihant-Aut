"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type CategoryId = "sensors" | "drives" | "plc" | "field" | "tools";

const categories: {
  id: CategoryId;
  label: string;
  short: string;
}[] = [
  { id: "sensors", label: "Sensors", short: "Sensors" },
  { id: "drives", label: "Drives & motors", short: "Drives" },
  { id: "plc", label: "PLC / HMI & SCADA", short: "PLC" },
  { id: "field", label: "Field instruments", short: "Instruments" },
  { id: "tools", label: "Tools & accs.", short: "Tools" },
];

type CatalogItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
  tagTone: "green" | "blue";
  specs?: string[];
  featured?: boolean;
};

const catalog: Record<
  CategoryId,
  { featured: CatalogItem; grid: CatalogItem[] }
> = {
  sensors: {
    featured: {
      id: "vision-pro",
      title: "Elite Vision Pro 4000 Series",
      description:
        "High-speed vision inspection with on-device AI for defect classification, alignment checks, and traceable quality metrics on high-throughput lines.",
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1400",
      tag: "Sensors",
      tagTone: "green",
      specs: ["IP67 rated", "4K imaging", "Ethernet/IP"],
      featured: true,
    },
    grid: [
      {
        id: "s1",
        title: "Photoelectric Mini-Sensor M18",
        description: "Diffuse and retro-reflective modes with teach-free setup for tight cells.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        tag: "Sensors",
        tagTone: "blue",
      },
      {
        id: "s2",
        title: "Inductive Proximity Pack",
        description: "Extended sensing distance with weld-field immunity and IO-Link diagnostics.",
        image:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
        tag: "Sensors",
        tagTone: "blue",
      },
      {
        id: "s3",
        title: "Safety Light Curtain SG4",
        description: "Type 4 safety with muting support and compact footprint for palletizers.",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
        tag: "Sensors",
        tagTone: "blue",
      },
      {
        id: "s4",
        title: "Ultrasonic Distance UM30",
        description: "Stable level and roll-diameter measurement with synchronized dual outputs.",
        image:
          "https://images.unsplash.com/photo-1581092918056-0c466c6e9189?auto=format&fit=crop&q=80&w=800",
        tag: "Sensors",
        tagTone: "blue",
      },
    ],
  },
  drives: {
    featured: {
      id: "drive-featured",
      title: "Ultra-Efficiency AC Drive Family",
      description:
        "Field-oriented control, regenerative braking options, and built-in harmonic mitigation for demanding motor loads across process industries.",
      image:
        "https://images.unsplash.com/photo-1565514020160-2e4ee58f2c90?auto=format&fit=crop&q=80&w=1400",
      tag: "Drives",
      tagTone: "green",
      specs: ["Up to 500 kW", "SIL3 STO", "Built-in PLC"],
      featured: true,
    },
    grid: [
      {
        id: "d1",
        title: "Ultra-Efficiency AC Drive (VFD)",
        description: "Compact frame with STO, safe torque off, and onboard energy metering.",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
        tag: "Drives",
        tagTone: "blue",
      },
      {
        id: "d2",
        title: "Servo Axis Package SA7",
        description: "Multi-axis synchronization with absolute encoders and one-cable motors.",
        image:
          "https://images.unsplash.com/photo-1565043589221-1a6fd9ae3ab8?auto=format&fit=crop&q=80&w=800",
        tag: "Drives",
        tagTone: "blue",
      },
      {
        id: "d3",
        title: "Dynamic Braking Unit DB2",
        description: "Dissipative braking for high inertia stops with thermal monitoring.",
        image:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
        tag: "Drives",
        tagTone: "blue",
      },
      {
        id: "d4",
        title: "Motor Starter MCCB Line",
        description: "Coordinated protection curves and busbar-ready enclosures for MCC rows.",
        image:
          "https://images.unsplash.com/photo-1621905251189-0fcc1cac3225?auto=format&fit=crop&q=80&w=800",
        tag: "Drives",
        tagTone: "blue",
      },
    ],
  },
  plc: {
    featured: {
      id: "plc-featured",
      title: "Modular PLC System v8.2",
      description:
        "Hot-swappable I/O slices, redundant CPUs, and integrated cybersecurity hardening for plant-wide control architectures.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1400",
      tag: "Control",
      tagTone: "green",
      specs: ["Redundant CPU", "CODESYS", "OPC UA"],
      featured: true,
    },
    grid: [
      {
        id: "p1",
        title: "Modular PLC System v8.2",
        description: "Expandable racks with deterministic motion and safety over Ethernet.",
        image:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
        tag: "Control",
        tagTone: "blue",
      },
      {
        id: "p2",
        title: "Optic-Touch 15\" Dashboard",
        description: "Multi-touch glass, sunlight-readable, and Class I Div 2 options.",
        image:
          "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        tag: "HMI",
        tagTone: "blue",
      },
      {
        id: "p3",
        title: "Remote I/O Slice RIO64",
        description: "Channel-level diagnostics and per-point fusing for marshalling cabinets.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        tag: "Control",
        tagTone: "blue",
      },
      {
        id: "p4",
        title: "Historian Edge Gateway",
        description: "Store-and-forward buffering with MQTT sparkplug for hybrid cloud.",
        image:
          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
        tag: "SCADA",
        tagTone: "blue",
      },
    ],
  },
  field: {
    featured: {
      id: "field-featured",
      title: "Precision Flow Transmitters",
      description:
        "Coriolis and magnetic flow platforms with density-derived mass flow and inline diagnostics for custody transfer and batching.",
      image:
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1400",
      tag: "Instruments",
      tagTone: "green",
      specs: ["±0.1% mass", "316L wetted", "HART 7"],
      featured: true,
    },
    grid: [
      {
        id: "f1",
        title: "Precision Flow Transmitters",
        description: "Custody-grade measurement with onboard concentration estimation.",
        image:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
        tag: "Instruments",
        tagTone: "blue",
      },
      {
        id: "f2",
        title: "Gauge Pressure Cell GP",
        description: "Ceramic capacitive core with fast step response for pulsating lines.",
        image:
          "https://images.unsplash.com/photo-1621905251189-0fcc1cac3225?auto=format&fit=crop&q=80&w=800",
        tag: "Instruments",
        tagTone: "blue",
      },
      {
        id: "f3",
        title: "Guided Wave Radar LVR",
        description: "Interface detection for foamy and turbulent liquids with dual thresholds.",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
        tag: "Instruments",
        tagTone: "blue",
      },
      {
        id: "f4",
        title: "Analytical Probe pH/ORP",
        description: "Self-cleaning reference junction and predictive sensor health scoring.",
        image:
          "https://images.unsplash.com/photo-1581092918056-0c466c6e9189?auto=format&fit=crop&q=80&w=800",
        tag: "Instruments",
        tagTone: "blue",
      },
    ],
  },
  tools: {
    featured: {
      id: "tools-featured",
      title: "Field Service Toolkit Pro",
      description:
        "Calibrated torque drivers, insulated sets, and labeled pouches for commissioning teams working across ATEX and non-Ex areas.",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1400",
      tag: "Tools",
      tagTone: "green",
      specs: ["ATEX kit", "Insulated", "Serialized"],
      featured: true,
    },
    grid: [
      {
        id: "t1",
        title: "Cable Harness Tester CT90",
        description: "Continuity, insulation resistance, and hipot in one portable unit.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        tag: "Tools",
        tagTone: "blue",
      },
      {
        id: "t2",
        title: "Precision Torque Wrench Set",
        description: "Click-type wrenches with angle capture and Bluetooth logging.",
        image:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
        tag: "Tools",
        tagTone: "blue",
      },
      {
        id: "t3",
        title: "Thermal Imaging Camera T320",
        description: "MSX enhancement and route-based trending for electrical surveys.",
        image:
          "https://images.unsplash.com/photo-1581092918056-0c466c6e9189?auto=format&fit=crop&q=80&w=800",
        tag: "Tools",
        tagTone: "blue",
      },
      {
        id: "t4",
        title: "Label Printer LP4 Industrial",
        description: "Heat-shrink and wrap-around labels with chemical-resistant ribbon.",
        image:
          "https://images.unsplash.com/photo-1621905251189-0fcc1cac3225?auto=format&fit=crop&q=80&w=800",
        tag: "Tools",
        tagTone: "blue",
      },
    ],
  },
};

function CategoryIcon({ id }: { id: CategoryId }) {
  const common = "h-5 w-5 shrink-0";
  switch (id) {
    case "sensors":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "drives":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 18V6h8l4 6-4 6H6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "plc":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "field":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M7 20h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 4v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 10h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "tools":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M14.7 6.3a4 4 0 0 1 0 5.7l-3 3-4-4 3-3a4 4 0 0 1 5.7 0Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="m5 19 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function TagPill({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "green" | "blue";
}) {
  const cls =
    tone === "green"
      ? "bg-[#e8f4ea] text-[#2d7a3e] ring-1 ring-[#2d7a3e]/15"
      : "bg-[#e8f2fc] text-aa-navy ring-1 ring-aa-border/80";
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${cls}`}>
      {children}
    </span>
  );
}

function SpecPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-aa-border bg-[#f4f6f8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-aa-muted">
      {children}
    </span>
  );
}

export function ProductsCatalogLayout() {
  const [category, setCategory] = useState<CategoryId>("sensors");
  const [sort, setSort] = useState("relevance");
  const [allLoaded, setAllLoaded] = useState(false);

  const data = catalog[category];

  const sortedGrid = useMemo(() => {
    const g = [...data.grid];
    if (sort === "name") g.sort((a, b) => a.title.localeCompare(b.title));
    return g;
  }, [data.grid, sort]);

  return (
    <section className="border-b border-aa-border bg-[#f4f6f8] py-12 md:py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(220px,260px)_1fr] lg:items-start lg:gap-10">
        <aside className="lg:sticky lg:top-20 lg:z-10 lg:self-start">
          <div className="rounded-2xl border border-aa-border/80 bg-aa-white p-5 shadow-sm ring-1 ring-black/[0.03]">
            <p className="flex items-center gap-2 text-sm font-bold text-aa-navy">
              <svg
                className="h-4 w-4 shrink-0 text-aa-lime"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8.5 6.2 12 13 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Product categories
            </p>
            <nav className="mt-4 space-y-1" aria-label="Product categories">
              {categories.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCategory(c.id);
                      setAllLoaded(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wide transition sm:text-[13px] ${
                      active
                        ? "bg-[#5a6b2e] text-white shadow-sm"
                        : "text-aa-black hover:bg-[#eef1f5]"
                    }`}
                    aria-current={active ? "true" : undefined}
                  >
                    <span className={active ? "text-white" : "text-aa-navy"}>
                      <CategoryIcon id={c.id} />
                    </span>
                    <span className="leading-snug">
                      {c.id === "drives"
                        ? "Drives & motors"
                        : c.id === "plc"
                          ? "PLC / HMI & SCADA"
                          : c.id === "field"
                            ? "Field instruments"
                            : c.id === "tools"
                              ? "Tools & accs."
                              : "Sensors"}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-6 rounded-2xl bg-aa-navy p-6 text-left shadow-md">
            <p className="text-base font-bold text-white">Need a custom automation solution?</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Tell us about your process and we will shortlist components, panels, and integration
              support.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-[#5a6b2e] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#4d5c26]"
            >
              Speak to an expert
            </Link>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-aa-navy sm:text-3xl">
              Featured offerings
            </h2>
            <label className="flex items-center gap-2 text-sm text-aa-muted">
              <span className="font-medium text-aa-navy">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-aa-border bg-aa-white px-3 py-2 text-sm font-medium text-aa-black outline-none ring-aa-lime focus:ring-2 focus:ring-aa-lime/30"
              >
                <option value="relevance">Relevance</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-aa-border/80 bg-aa-white shadow-md ring-1 ring-black/[0.04]">
            <div className="flex flex-col lg:flex-row">
              <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:w-1/2 lg:min-h-[320px]">
                <Image
                  src={data.featured.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8 lg:justify-center">
                <TagPill tone={data.featured.tagTone}>{data.featured.tag}</TagPill>
                <h3 className="mt-4 text-2xl font-bold leading-tight text-aa-navy sm:text-[1.65rem]">
                  {data.featured.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                  {data.featured.description}
                </p>
                {data.featured.specs?.length ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {data.featured.specs.map((s) => (
                      <SpecPill key={s}>{s}</SpecPill>
                    ))}
                  </div>
                ) : null}
                <Link
                  href={`/products/${data.featured.id}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-[#2d7a3e] hover:underline"
                >
                  View details
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2">
            {sortedGrid.map((item) => (
              <li
                key={item.id}
                className="overflow-hidden rounded-2xl border border-aa-border/80 bg-aa-white shadow-md ring-1 ring-black/[0.04]"
              >
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 45vw, 100vw"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <TagPill tone={item.tagTone}>{item.tag}</TagPill>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-aa-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-aa-service-muted">{item.description}</p>
                  <Link
                    href={`/products/${item.id}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-[#2d7a3e] hover:underline"
                  >
                    View details
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              disabled={allLoaded}
              onClick={() => setAllLoaded(true)}
              className="rounded-lg border-2 border-aa-navy bg-aa-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-aa-navy transition hover:bg-[#f0f4fa] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {allLoaded ? "All products shown" : "Load more products"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
