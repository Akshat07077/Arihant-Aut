import Link from "next/link";

function IconEnvelope({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="m2 6 7.5 5a2 2 0 0 0 2.2 0L18 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ServicesReadyCta() {
  return (
    <section
      className="border-b border-aa-border bg-[#f0f2f5] py-16 md:py-20 lg:py-24"
      aria-labelledby="services-ready-cta-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="rounded-[1.35rem] bg-[#002b54] px-6 py-14 shadow-lg sm:rounded-3xl sm:px-10 sm:py-16 md:px-14 md:py-20 lg:px-16">
          <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
            <h2
              id="services-ready-cta-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Ready to Automate?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#94a3b8] sm:text-lg">
              Consult with our engineering experts to develop a roadmap for your industrial
              digital transformation.
            </p>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:justify-center">
              <Link
                href="/contact#quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#4b6b00] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d5800] sm:text-base"
              >
                Request a Service Quote
                <IconEnvelope className="h-5 w-5 shrink-0" />
              </Link>
              <Link
                href="/our-projects"
                className="inline-flex items-center justify-center rounded-md border border-[#1a4a7a] bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5 sm:text-base"
              >
                View Project Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
