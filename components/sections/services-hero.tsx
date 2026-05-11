import Image from "next/image";

const HERO_IMAGE = "/services/68892f235cacf440f7a91c718a16d144dc6ba4f5.png";

export function ServicesHero() {
  return (
    <section
      className="relative min-h-[min(72vh,640px)] w-full overflow-hidden lg:min-h-[min(78vh,720px)]"
      aria-labelledby="services-hero-heading"
    >
      <Image
        src={HERO_IMAGE}
        alt="Industrial robotic arm used in precision automation"
        fill
        priority
        className="object-cover object-[62%_center] sm:object-[58%_center] lg:object-[52%_center]"
        sizes="100vw"
      />
      {/* Blue treatment: base tint + left-heavy gradient so copy matches the 1280×530-style comp */}
      <div
        className="absolute inset-0 bg-[#002b54]/80"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#001d3d]/95 via-[#002b54]/78 to-[#003366]/45"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_70%_35%,rgba(255,255,255,0.08)_0%,transparent_55%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[min(72vh,640px)] max-w-[1320px] flex-col justify-center px-4 py-16 text-left sm:px-6 sm:py-20 lg:min-h-[min(78vh,720px)] lg:py-24">
        <p className="inline-flex w-fit rounded-md bg-aa-lime px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white sm:text-[11px]">
          Expert solutions
        </p>
        <h1
          id="services-hero-heading"
          className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.35rem] lg:leading-[1.08]"
        >
          <span className="block text-white">Engineering the</span>
          <span className="mt-1 block text-aa-lime">Future of Industry</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:max-w-2xl md:text-xl">
          Comprehensive automation services designed for precision, efficiency, and
          seamless industrial integration.
        </p>
      </div>
    </section>
  );
}
