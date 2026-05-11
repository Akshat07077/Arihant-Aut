"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteLogo } from "@/components/brand/site-logo";

const nav = [
  { href: "/", label: "HOME" },
  { href: "/services", label: "SERVICES" },
  { href: "/products", label: "PRODUCTS" },
  { href: "/our-projects", label: "OUR PROJECTS" },
  { href: "/about", label: "ABOUT US" },
  { href: "/contact", label: "CONTACT US" },
] as const;

function SearchField() {
  const pathname = usePathname();
  const onProjects =
    pathname === "/our-projects" || pathname.startsWith("/our-projects/");
  const onProducts =
    pathname === "/products" || pathname.startsWith("/products/");
  const placeholder = onProjects
    ? "Search projects..."
    : onProducts
      ? "Search products..."
      : "Search...";
  const action = onProjects ? "/our-projects" : "/products";

  return (
    <form
      action={action}
      method="get"
      className="hidden w-full max-w-[220px] lg:block xl:max-w-[260px]"
      role="search"
    >
      <label htmlFor="header-search" className="sr-only">
        {onProjects ? "Search projects" : onProducts ? "Search products" : "Search"}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-aa-muted">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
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
          id="header-search"
          name="q"
          type="search"
          placeholder={placeholder}
          className="h-10 w-full rounded-full border border-aa-border bg-aa-search-bg py-2 pl-10 pr-4 text-sm text-aa-black placeholder:text-aa-muted outline-none ring-aa-lime focus:border-aa-lime focus:ring-2 focus:ring-aa-lime/30"
        />
      </div>
    </form>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const onProducts =
    pathname === "/products" || pathname.startsWith("/products/");

  return (
    <header className="sticky top-0 z-50 border-b border-aa-border bg-aa-white shadow-sm">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-6">
        <SiteLogo />

        <nav className="order-3 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wide text-aa-black lg:order-none lg:flex-1 lg:justify-center lg:gap-8 lg:text-[13px]">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-1 transition-colors hover:text-aa-lime ${
                  active ? "text-aa-lime" : ""
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-aa-lime" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <SearchField />
          <Link
            href="/contact#quote"
            className={`whitespace-nowrap rounded-md px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white shadow-sm transition sm:px-5 sm:text-sm ${
              onProducts
                ? "bg-aa-green-dark hover:bg-aa-green-dark-hover"
                : "bg-aa-navy hover:bg-[#003a70]"
            }`}
          >
            Request a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
