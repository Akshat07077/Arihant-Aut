import Image from "next/image";
import Link from "next/link";
import type { ProductHeroContent } from "@/lib/product-detail";

function IconSend({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M2 10 18 2 10 18v-5H7L2 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconDoc({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M6 3h6l3 3v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 3v4h3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function IconGear({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 3v1.5M10 15.5V17M3 10h1.5M15.5 10H17M4.6 4.6l1.1 1.1M14.3 14.3l1.1 1.1M4.6 15.4l1.1-1.1M14.3 5.7l1.1-1.1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M4 9.5 7.5 13 14 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductDetailHero({ product }: { product: ProductHeroContent }) {
  return (
    <section
      className="border-b border-aa-border bg-aa-white py-12 md:py-16 lg:py-20"
      aria-labelledby="product-detail-title"
    >
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/[0.06] sm:max-w-lg lg:mx-0 lg:max-w-none">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#1e4a72_0%,#0a1628_62%,#050a12_100%)]"
            aria-hidden
          />
          <div className="relative z-10 flex h-full items-center justify-center p-8 sm:p-10">
            <div className="relative aspect-square w-[88%] max-w-sm">
              <Image
                src={product.image}
                alt={product.title}
                fill
                priority
                className="object-contain drop-shadow-2xl"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5a6b2e] sm:text-xs">
            {product.eyebrow}
          </p>
          <h1
            id="product-detail-title"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-aa-navy sm:text-4xl lg:text-[2.35rem]"
          >
            {product.title}
          </h1>
          <p className="mt-2 text-base font-medium text-aa-muted sm:text-lg">{product.model}</p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {product.specs.map((row) => (
              <div
                key={row.label}
                className="rounded-md border border-aa-border bg-[#f4f4f4] px-3 py-3 sm:px-4 sm:py-4"
              >
                <dt className="text-[10px] font-bold uppercase tracking-wide text-aa-muted sm:text-[11px]">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-aa-black sm:text-base">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <p className="flex items-center gap-2 text-base font-bold text-aa-navy">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f4ea] text-[#2d7a3e]">
                <IconGear className="h-4 w-4" />
              </span>
              Precision engineered features
            </p>
            <ul className="mt-4 space-y-3">
              {product.features.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-aa-service-muted sm:text-[15px]">
                  <span className="mt-0.5 shrink-0 text-[#2d7a3e]">
                    <IconCheck className="h-5 w-5" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex w-full max-w-xl flex-col gap-3">
            <Link
              href="/contact#quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-aa-navy px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#003a70] sm:text-base"
            >
              <IconSend className="h-5 w-5" />
              Enquiry / Request quote
            </Link>
            <Link
              href="#databook"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-aa-border bg-aa-white px-5 py-3.5 text-sm font-semibold text-aa-navy shadow-sm transition hover:bg-[#f6f8fb] sm:text-base"
            >
              <IconDoc className="h-5 w-5 text-aa-navy" />
              Get data book
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
