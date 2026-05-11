function IconSearch({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m17 17 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconCompass({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M14 9 11 19h6l-3-10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function IconWrench({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M8 19 17 10a3 3 0 0 1 4 4l-9 9-3-1-1-3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="m6 22 2-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconGearCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M14 6v2M14 20v2M6 14h2M20 14h2M8.2 8.2l1.4 1.4M18.4 18.4l1.4 1.4M8.2 19.8l1.4-1.4M18.4 9.6l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="4.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 14l1.5 1.5L17 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const steps = [
  {
    title: "Consultation",
    description: "Analyzing site requirements and identifying performance gaps.",
    Icon: IconSearch,
  },
  {
    title: "Design",
    description: "Creating customized engineering blueprints and logic flowcharts.",
    Icon: IconCompass,
  },
  {
    title: "Execution",
    description: "Deployment, wiring, and integration with professional oversight.",
    Icon: IconWrench,
  },
  {
    title: "Support",
    description: "Continuous monitoring and 24/7 technical assistance.",
    Icon: IconGearCheck,
  },
] as const;

export function ArchitectureOfEfficiency() {
  return (
    <section
      className="border-b border-aa-border bg-[#f8f9fa] py-16 md:py-20 lg:py-24"
      aria-labelledby="architecture-efficiency-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-[#6a7344]">
          Our Process
        </p>
        <h2
          id="architecture-efficiency-heading"
          className="mx-auto mt-4 max-w-3xl text-center text-3xl font-bold tracking-tight text-aa-navy md:text-4xl"
        >
          The Architecture of Efficiency
        </h2>

        <ul className="mt-14 grid list-none gap-10 sm:grid-cols-2 sm:gap-12 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {steps.map((step) => {
            const Icon = step.Icon;
            return (
              <li key={step.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-aa-white text-aa-navy shadow-md ring-1 ring-black/[0.04]">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-aa-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
