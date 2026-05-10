function MissionGraphic({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="aa-bar-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.9" />
        </linearGradient>
        <filter id="aa-mission-shadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter="url(#aa-mission-shadow)">
        <rect x="24" y="118" width="26" height="62" rx="6" fill="url(#aa-bar-face)" />
        <rect x="70" y="98" width="26" height="82" rx="6" fill="url(#aa-bar-face)" />
        <rect x="116" y="58" width="26" height="122" rx="6" fill="url(#aa-bar-face)" />
        <rect x="162" y="108" width="26" height="72" rx="6" fill="url(#aa-bar-face)" />
        <path
          d="M 38 86 Q 129 22 220 86"
          stroke="white"
          strokeOpacity="0.9"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      className="border-b border-aa-border bg-aa-white py-16 md:py-24"
      aria-labelledby="who-we-are-heading"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="max-w-xl lg:max-w-none">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-aa-lime">
            WHO WE ARE
          </p>
          <h2
            id="who-we-are-heading"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-aa-blue md:text-4xl lg:text-[2.35rem]"
          >
            Leading Electrical &amp; Instrument Supplier
          </h2>
          <p className="mt-6 text-base leading-relaxed text-aa-muted md:text-lg">
            Arihant Automation is a leading supplier and service provider with
            experience in various process industries. We focus on easing human
            efforts with customized solutions at reasonable costs.
          </p>

          <div className="mt-10 flex gap-4">
            <span
              className="mt-1 h-12 w-1 shrink-0 rounded-full bg-aa-lime"
              aria-hidden
            />
            <div>
              <h3 className="text-xl font-bold text-aa-blue md:text-2xl">
                Our Mission &amp; Vision
              </h3>
              <p className="mt-4 text-base italic leading-relaxed text-aa-muted md:text-lg">
                To serve with honesty and provide quality products for challenging
                applications at affordable rates.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[280px] justify-end sm:min-h-[320px] lg:min-h-[400px]">
          <div
            className="flex w-full max-w-lg flex-1 items-center justify-center rounded-2xl rounded-l-[2rem] bg-gradient-to-br from-[#0d4a52] via-[#126056] to-[#1f6b45] py-14 pl-6 pr-8 shadow-lg sm:rounded-l-[2.5rem] sm:py-16 lg:max-w-none lg:rounded-l-[2.75rem]"
            aria-hidden
          >
            <MissionGraphic className="h-44 w-44 sm:h-52 sm:w-52 lg:h-56 lg:w-56" />
          </div>
        </div>
      </div>
    </section>
  );
}
