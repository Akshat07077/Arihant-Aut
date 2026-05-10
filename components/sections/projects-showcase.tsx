const placeholders = [
  {
    id: "p1",
    className:
      "bg-[radial-gradient(ellipse_120%_100%_at_15%_0%,#b5cf9e_0%,#e8efe3_42%,#f7f9f6_100%)]",
  },
  {
    id: "p2",
    className: "bg-gradient-to-br from-[#4a9e96] via-[#8ec9c4] to-[#dceef6]",
  },
  {
    id: "p3",
    className: "bg-gradient-to-br from-[#f0b89a] via-[#ebe4cf] to-[#a8b89a]",
  },
] as const;

export function ProjectsShowcase() {
  return (
    <section
      id="our-projects"
      className="bg-[#f2f4f6] py-16 md:py-20 lg:py-24"
      aria-labelledby="our-projects-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <h2
          id="our-projects-heading"
          className="text-center text-2xl font-bold tracking-tight text-aa-navy sm:text-3xl md:text-4xl"
        >
          Our Projects
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 lg:mt-14">
          {placeholders.map((item) => (
            <div
              key={item.id}
              className={`aspect-[3/2] w-full rounded-xl shadow-sm ring-1 ring-black/5 ${item.className}`}
              aria-hidden
            />
          ))}
        </div>
      </div>
    </section>
  );
}
