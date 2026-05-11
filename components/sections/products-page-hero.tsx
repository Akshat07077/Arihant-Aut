export function ProductsPageHero() {
  return (
    <section
      className="border-b border-aa-border bg-[#f0f2f5] py-16 md:py-20 lg:py-24"
      aria-labelledby="products-hero-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 text-center sm:px-6">
        <h1
          id="products-hero-heading"
          className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-[3.25rem] md:leading-[1.12]"
        >
          <span className="text-aa-navy">Engineered for </span>
          <span className="text-aa-lime">Precision.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-aa-service-muted md:text-lg">
          Browse our comprehensive range of high-performance industrial automation components.
          From advanced sensors to robust drives, find the exact specifications for your
          facility.
        </p>

        <form
          action="/products"
          method="get"
          role="search"
          className="mx-auto mt-10 w-full max-w-3xl"
        >
          <label htmlFor="products-hero-search" className="sr-only">
            Search products
          </label>
          <div className="flex flex-col gap-2 rounded-xl bg-aa-white p-2 shadow-md ring-1 ring-black/[0.06] sm:flex-row sm:items-center sm:gap-0 sm:p-2">
            <div className="relative flex min-h-[52px] flex-1 items-center pl-3 sm:pl-4">
              <span className="pointer-events-none text-aa-muted" aria-hidden>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="m16.5 16.5 4 4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                id="products-hero-search"
                name="q"
                type="search"
                placeholder="Search by product name, model number, or category..."
                className="w-full border-0 bg-transparent py-3 pl-3 pr-3 text-sm text-aa-black outline-none placeholder:text-aa-muted sm:text-[15px]"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-aa-navy px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#003a70] sm:mr-1 sm:py-3.5"
            >
              Find
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
