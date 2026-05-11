export function ProjectsPageHero() {
  return (
    <section
      className="border-b border-aa-border bg-aa-white py-16 md:py-20 lg:py-24"
      aria-labelledby="projects-hero-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#6a7344]">
          Success stories
        </p>
        <h1
          id="projects-hero-heading"
          className="mt-5 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-[3.25rem] md:leading-[1.1]"
        >
          <span className="text-aa-navy">Industrial </span>
          <span className="text-[#5c7a2e]">Precision</span>
          <span className="text-aa-navy"> in Motion.</span>
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-aa-service-muted md:text-lg">
          Explore our portfolio of cutting-edge automation implementations across diverse
          sectors. We turn complex industrial challenges into seamless, high-performance
          operations.
        </p>
      </div>
    </section>
  );
}
