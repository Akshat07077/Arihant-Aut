"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type FilterId = "all" | "oil-gas" | "pharmaceutical" | "manufacturing" | "logistics";

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "oil-gas", label: "Oil & Gas" },
  { id: "pharmaceutical", label: "Pharmaceutical" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "logistics", label: "Logistics" },
];

const projects = [
  {
    id: "pipeline",
    filter: "oil-gas" as const,
    sector: "Energy sector",
    title: "Oil & Gas Pipeline Monitoring",
    description:
      "Integrated SCADA architecture with redundant PLCs and IoT edge sensors for leak detection, pressure trending, and remote asset visibility across long-haul distribution networks.",
    image:
      "https://images.unsplash.com/photo-1581094271901-8022df446614?auto=format&fit=crop&q=80&w=1400",
    layout: "horizontal-image-left" as const,
    featured: true,
    linkLabel: "View Details" as const,
  },
  {
    id: "pharma-pack",
    filter: "pharmaceutical" as const,
    sector: "Healthcare",
    title: "Automated Pharmaceutical Packaging",
    description:
      "High-speed robotic pick-and-place with vision verification, serialization tracking, and batch-level audit trails aligned with regulatory packaging workflows.",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=900",
    layout: "vertical" as const,
    featured: false,
    linkLabel: "View Details" as const,
  },
  {
    id: "warehouse",
    filter: "logistics" as const,
    sector: "Logistics",
    title: "Smart Warehouse Sorting System",
    description:
      "AI-assisted conveyor routing, barcode validation, and dynamic lane assignment to increase throughput while reducing mis-picks in high-SKU fulfillment centers.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c831b6?auto=format&fit=crop&q=80&w=900",
    layout: "vertical" as const,
    featured: false,
    linkLabel: "View Details" as const,
  },
  {
    id: "chassis",
    filter: "manufacturing" as const,
    sector: "Automotive",
    title: "Precision Chassis Assembly Line",
    description:
      "Synchronized servo lines, safety-rated motion, and torque-managed fastening cells for repeatable chassis builds with minimal changeover between vehicle variants.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1400",
    layout: "horizontal-image-right" as const,
    featured: false,
    linkLabel: "View Case Study" as const,
  },
];

function SectorMark({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-2 w-2 shrink-0 rounded-full bg-[#2d7a3e] ${className ?? ""}`}
      aria-hidden
    />
  );
}

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-aa-border/80 bg-aa-white shadow-md ring-1 ring-black/[0.03]">
      {children}
    </div>
  );
}

export function ProjectsCaseStudies() {
  const [active, setActive] = useState<FilterId>("all");

  const visible = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => p.filter === active);
  }, [active]);

  const show = (id: string) => visible.some((p) => p.id === id);
  const masonry = active === "all" && visible.length === 4;
  const spanWide = masonry ? "lg:col-span-2" : "lg:col-span-3";
  const spanNarrow = masonry ? "lg:col-span-1" : "lg:col-span-3";

  return (
    <section
      className="border-b border-aa-border bg-[#f4f6f8] py-14 md:py-16 lg:py-20"
      aria-label="Project case studies"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {filters.map((f) => {
            const isOn = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isOn
                    ? "bg-[#2d7a3e] text-white shadow-sm"
                    : "bg-[#e8ecf1] text-aa-muted hover:bg-[#dde3ea] hover:text-aa-black"
                }`}
                aria-pressed={isOn}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <p className="mt-12 text-center text-aa-muted">No projects in this category yet.</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:grid-rows-2 lg:gap-7">
            {show("pipeline") ? (
              <div className={spanWide}>
                <article id="pipeline">
                  <CardShell>
                    <div className="flex min-h-[320px] flex-col md:min-h-[280px] lg:min-h-[300px] lg:flex-row">
                      <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-64 lg:h-auto lg:w-1/2">
                        <Image
                          src={projects[0].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 40vw, 100vw"
                        />
                        <span className="absolute left-3 top-3 rounded bg-aa-navy px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                          Featured case study
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:justify-center">
                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d7a3e]">
                          <SectorMark />
                          {projects[0].sector}
                        </p>
                        <h2 className="mt-3 text-xl font-bold leading-snug text-aa-navy sm:text-2xl">
                          {projects[0].title}
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                          {projects[0].description}
                        </p>
                        <Link
                          href={`#${projects[0].id}`}
                          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#2d7a3e] hover:underline"
                        >
                          {projects[0].linkLabel}
                          <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </div>
                  </CardShell>
                </article>
              </div>
            ) : null}

            {show("pharma-pack") ? (
              <div className={spanNarrow}>
                <article id="pharma-pack">
                  <CardShell>
                    <div className="flex min-h-[420px] flex-col lg:min-h-0">
                      <div className="relative aspect-[16/11] w-full shrink-0 sm:aspect-[16/10] lg:aspect-[4/3] lg:min-h-[220px]">
                        <Image
                          src={projects[1].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 33vw, 100vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-8">
                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d7a3e]">
                          <SectorMark />
                          {projects[1].sector}
                        </p>
                        <h2 className="mt-3 text-lg font-bold leading-snug text-aa-navy sm:text-xl">
                          {projects[1].title}
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                          {projects[1].description}
                        </p>
                        <Link
                          href={`#${projects[1].id}`}
                          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#2d7a3e] hover:underline"
                        >
                          {projects[1].linkLabel}
                          <span aria-hidden>↗</span>
                        </Link>
                      </div>
                    </div>
                  </CardShell>
                </article>
              </div>
            ) : null}

            {show("warehouse") ? (
              <div className={masonry ? `${spanNarrow} lg:row-start-2` : spanNarrow}>
                <article id="warehouse">
                  <CardShell>
                    <div className="flex min-h-[420px] flex-col lg:min-h-0">
                      <div className="relative aspect-[16/11] w-full shrink-0 sm:aspect-[16/10] lg:aspect-[4/3] lg:min-h-[220px]">
                        <Image
                          src={projects[2].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 33vw, 100vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-8">
                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d7a3e]">
                          <SectorMark />
                          {projects[2].sector}
                        </p>
                        <h2 className="mt-3 text-lg font-bold leading-snug text-aa-navy sm:text-xl">
                          {projects[2].title}
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                          {projects[2].description}
                        </p>
                        <Link
                          href={`#${projects[2].id}`}
                          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#2d7a3e] hover:underline"
                        >
                          {projects[2].linkLabel}
                          <span aria-hidden>↗</span>
                        </Link>
                      </div>
                    </div>
                  </CardShell>
                </article>
              </div>
            ) : null}

            {show("chassis") ? (
              <div className={masonry ? `${spanWide} lg:row-start-2` : spanWide}>
                <article id="chassis">
                  <CardShell>
                    <div className="flex min-h-[320px] flex-col md:min-h-[280px] lg:min-h-[300px] lg:flex-row-reverse">
                      <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-64 lg:h-auto lg:w-1/2">
                        <Image
                          src={projects[3].image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 40vw, 100vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:justify-center">
                        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2d7a3e]">
                          <SectorMark />
                          {projects[3].sector}
                        </p>
                        <h2 className="mt-3 text-xl font-bold leading-snug text-aa-navy sm:text-2xl">
                          {projects[3].title}
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                          {projects[3].description}
                        </p>
                        <Link
                          href={`#${projects[3].id}`}
                          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#2d7a3e] hover:underline"
                        >
                          {projects[3].linkLabel}
                          <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </div>
                  </CardShell>
                </article>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
