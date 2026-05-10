const services = [
  {
    title: "Variable Frequency Drives",
    description:
      "AC Drive and Servo Drive solutions for precise motor control and energy efficiency.",
    tone: "blue" as const,
    icon: "lightning",
  },
  {
    title: "Industrial Sensors",
    description:
      "Photoelectric, Proximity, and Vision sensors for advanced detection and automation.",
    tone: "green" as const,
    icon: "shield",
  },
  {
    title: "PLC, HMI & SCADA",
    description:
      'Full control logic and graphics development for 3", 4.3", 7", 12", and 15" interfaces.',
    tone: "blue" as const,
    icon: "monitor",
  },
  {
    title: "Field Instruments",
    description:
      "Pressure gauges, level transmitters, and flow measurement for process monitoring.",
    tone: "green" as const,
    icon: "gauge",
  },
  {
    title: "Barcode & Safety",
    description:
      "Advanced barcode readers and certified safety controllers for plant protection.",
    tone: "blue" as const,
    icon: "barcode",
  },
  {
    title: "Tower Lights & Relays",
    description:
      "Visual signaling and robust switching solutions for industrial equipment.",
    tone: "green" as const,
    icon: "info",
  },
];

function ServiceIcon({ name }: { name: string }) {
  switch (name) {
    case "lightning":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
          <path
            d="M12 3 5 6v6c0 5 3.5 9 7 10 3.5-1 7-5 7-10V6l-7-3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "monitor":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "gauge":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
          <path
            d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 14V8M4.5 18a8 8 0 1 1 15 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M17 10h3M4 10h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "barcode":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
          <rect x="4" y="5" width="2" height="14" rx="0.5" />
          <rect x="7.5" y="5" width="1.2" height="14" rx="0.5" />
          <rect x="10" y="5" width="2.5" height="14" rx="0.5" />
          <rect x="14" y="5" width="1.5" height="14" rx="0.5" />
          <rect x="17" y="5" width="3" height="14" rx="0.5" />
        </svg>
      );
    case "info":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 10v6M12 7h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function CoreServices() {
  return (
    <section
      id="core-services"
      className="border-b border-aa-border bg-aa-white py-16 md:py-24"
      aria-labelledby="core-services-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <h2
          id="core-services-heading"
          className="text-center text-3xl font-bold tracking-tight text-aa-navy md:text-4xl"
        >
          Our{" "}
          <span className="relative inline-block px-0.5 pb-2">
            Core
            <span
              className="absolute bottom-0 left-1/2 h-0.5 w-9 -translate-x-1/2 rounded-full bg-aa-lime"
              aria-hidden
            />
          </span>{" "}
          Services
        </h2>

        <ul className="mt-12 grid list-none gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {services.map((item) => {
            const isBlue = item.tone === "blue";
            return (
              <li
                key={item.title}
                className="rounded-xl border border-aa-border/80 bg-aa-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                    isBlue
                      ? "bg-aa-icon-blue-bg text-aa-navy"
                      : "bg-aa-icon-green-bg text-[#2d7a3e]"
                  }`}
                >
                  <ServiceIcon name={item.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-aa-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-aa-service-muted md:text-[15px]">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
