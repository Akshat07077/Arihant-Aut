import Image from "next/image";
import Link from "next/link";

const IMG_AUTOMATION =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=70&w=1200";
const IMG_FIELD =
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=75&w=1600";

function IconGear({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 6v2M16 24v2M6 16h2M24 16h2M8.5 8.5l1.4 1.4M22.1 22.1l1.4 1.4M8.5 23.5l1.4-1.4M22.1 9.9l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M10 6 9 4M22 6l1-2M26 10l2-1M26 22l2 1M22 26l1 2M10 26l-1 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconTerminal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect x="5" y="7" width="22" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 13h6M9 17h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="m17 20 3-3-3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconLightning({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden>
      <path d="M18 4 8 18h6l-2 10 12-16h-7l1-8Z" />
    </svg>
  );
}

function IconInstrument({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M9 26h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 6v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="12" y="4" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13 20h6v6H13z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function LearnMoreLink({ href, wide }: { href: string; wide?: boolean }) {
  return (
    <Link
      href={href}
      className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-aa-lime transition hover:text-aa-lime-hover"
    >
      Learn More
      <span aria-hidden>{wide ? "→" : "›"}</span>
    </Link>
  );
}

export function IndustrialExcellence() {
  return (
    <section
      className="border-b border-aa-border bg-[#f0f3f7] py-16 md:py-20 lg:py-24"
      aria-labelledby="industrial-excellence-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <h2
          id="industrial-excellence-heading"
          className="text-3xl font-bold tracking-tight text-aa-navy md:text-4xl"
        >
          Industrial Excellence
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-aa-service-muted md:text-lg">
          We provide end-to-end automation services that transform legacy operations into
          high-performance digital ecosystems.
        </p>

        <div className="mt-12 grid auto-rows-fr gap-6 lg:grid-cols-3">
          {/* 1 — wide top-left */}
          <article className="relative flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-aa-border/80 bg-aa-white shadow-sm lg:col-span-2 lg:min-h-[340px] lg:flex-row">
            <div className="relative z-10 flex flex-1 flex-col p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-aa-navy text-aa-lime">
                <IconGear className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-aa-navy sm:text-2xl">
                Industrial Automation Solutions
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                Complete turnkey solutions for factory modernization, process optimization,
                and intelligent machine control systems.
              </p>
              <LearnMoreLink href="#industrial-automation" wide />
            </div>
            <div className="relative min-h-[200px] flex-1 border-t border-aa-border/60 lg:min-h-0 lg:border-l lg:border-t-0">
              <Image
                src={IMG_AUTOMATION}
                alt=""
                fill
                className="object-cover opacity-[0.22]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <span
                className="pointer-events-none absolute right-4 top-4 text-7xl font-bold tabular-nums text-aa-navy/[0.08] sm:right-6 sm:top-6 sm:text-8xl"
                aria-hidden
              >
                01
              </span>
            </div>
          </article>

          {/* 2 — narrow top-right */}
          <article className="flex min-h-[280px] flex-col rounded-2xl border border-aa-border/80 bg-[#e8ecf2] p-8 shadow-sm sm:p-10 lg:min-h-[340px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-aa-lime text-aa-navy">
              <IconTerminal className="h-7 w-7" />
            </div>
            <h3 className="mt-6 text-lg font-bold leading-snug text-aa-navy sm:text-xl">
              PLC/HMI &amp; SCADA Development
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
              Robust logic programming and intuitive visualization interfaces for real-time
              monitoring and control.
            </p>
            <LearnMoreLink href="#plc-hmi-scada" />
          </article>

          {/* 3 — narrow bottom-left */}
          <article className="flex min-h-[280px] flex-col rounded-2xl border border-aa-border/80 bg-[#e8ecf2] p-8 shadow-sm sm:p-10 lg:min-h-[340px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-aa-navy text-aa-lime">
              <IconLightning className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-lg font-bold leading-snug text-aa-navy sm:text-xl">
              VFD &amp; Servo Drive Implementation
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
              Precision motion control systems and energy-efficient motor drive solutions for
              dynamic industrial loads.
            </p>
            <LearnMoreLink href="#vfd-servo" />
          </article>

          {/* 4 — wide bottom-right */}
          <article className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl border border-aa-border/80 shadow-sm lg:col-span-2 lg:min-h-[340px]">
            <Image
              src={IMG_FIELD}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aa-navy via-aa-navy/85 to-aa-navy/55" aria-hidden />
            <span
              className="pointer-events-none absolute right-4 top-4 text-7xl font-bold tabular-nums text-white/[0.12] sm:right-6 sm:top-6 sm:text-8xl"
              aria-hidden
            >
              04
            </span>
            <div className="relative z-10 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-aa-lime text-aa-navy">
                <IconInstrument className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white sm:text-2xl">
                Field Instrumentation &amp; Measurement
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-[15px]">
                Accurate sensing and measurement technologies for pressure, flow, temperature,
                and analytical parameters.
              </p>
              <LearnMoreLink href="#field-instrumentation" wide />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
