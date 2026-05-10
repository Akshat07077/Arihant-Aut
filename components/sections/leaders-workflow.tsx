const pillars = [
  { highlight: "100%", line: "Quality & Reliability" },
  { highlight: "Authorized", line: "Banner Engineering Partner" },
  { highlight: "Custom", line: "Innovative Solutions" },
  { highlight: "Honest", line: "Affordable Pricing" },
] as const;

const steps = [
  { n: 1, title: "Consultation", description: "Understanding your needs" },
  { n: 2, title: "Design", description: "Technical architecture" },
  { n: 3, title: "Implementation", description: "Deployment & Testing" },
  { n: 4, title: "Support", description: "Post-launch maintenance" },
] as const;

export function LeadersWorkflow() {
  return (
    <>
      <section
        id="why-leaders"
        className="bg-aa-navy py-16 md:py-20 lg:py-24"
        aria-labelledby="why-leaders-heading"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <h2
            id="why-leaders-heading"
            className="text-center text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl"
          >
            Why Industry Leaders Choose Us
          </h2>
          <ul className="mt-12 grid list-none grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {pillars.map((item) => (
              <li key={item.highlight} className="text-center">
                <p className="text-3xl font-bold tracking-tight text-aa-lime sm:text-4xl md:text-[2.15rem]">
                  {item.highlight}
                </p>
                <p className="mt-3 text-sm font-medium leading-snug text-white/95 sm:text-base">
                  {item.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="workflow"
        className="border-b border-aa-border bg-aa-white py-16 md:py-20 lg:py-24"
        aria-labelledby="workflow-heading"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <h2
            id="workflow-heading"
            className="text-center text-2xl font-bold tracking-tight text-aa-navy sm:text-3xl md:text-4xl"
          >
            Our Workflow
          </h2>
          <ol className="mt-12 grid list-none grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:mt-14 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <li key={step.n} className="flex flex-col items-center text-center">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-aa-lime text-xl font-bold text-white shadow-md sm:h-16 sm:w-16 sm:text-2xl"
                  aria-hidden
                >
                  {step.n}
                </span>
                <h3 className="mt-5 text-lg font-bold text-aa-navy sm:text-xl">{step.title}</h3>
                <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
