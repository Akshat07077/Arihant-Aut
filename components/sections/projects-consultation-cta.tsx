import Link from "next/link";

export function ProjectsConsultationCta() {
  return (
    <section className="border-b border-aa-border bg-[#f4f6f8] py-14 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="flex flex-col gap-8 rounded-2xl bg-[#001d3d] px-6 py-10 shadow-lg sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:rounded-r-[1.75rem] lg:rounded-l-2xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
              Have a similar project in mind?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              Our engineers are ready to design a custom solution tailored to your specific
              process requirements.
            </p>
          </div>
          <div className="shrink-0 lg:pl-4">
            <Link
              href="/contact#quote"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#4a6d00] px-8 py-4 text-center text-sm font-bold text-white shadow-sm transition hover:bg-[#3d5c00] sm:text-base lg:w-auto"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
