import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2400";

export function Hero() {
  return (
    <section className="relative min-h-[min(88vh,720px)] w-full overflow-hidden">
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-aa-blue-hero/85 mix-blend-multiply"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-aa-blue-hero/90 via-aa-blue-hero/55 to-aa-blue-hero/65"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[min(88vh,720px)] flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl">
          Advanced Industrial Automation Solutions
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/95 sm:text-lg md:text-xl">
          Empowering industries with cutting-edge electrical and instrument
          solutions. Authorized Distributor for{" "}
          <span className="font-semibold text-aa-lime">Banner Engineering India</span>
          .
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact#quote"
            className="inline-flex min-w-[140px] items-center justify-center rounded-md bg-aa-lime px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-aa-lime-hover"
          >
            Get Quote
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-w-[140px] items-center justify-center rounded-md border-2 border-white bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
