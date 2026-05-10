import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-aa-border bg-aa-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-aa-blue">
            Arihant Automation
          </p>
          <p className="mt-1 max-w-md text-sm text-aa-muted">
            Industrial automation, electrical, and instrumentation solutions.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-aa-muted">
          <Link href="/" className="hover:text-aa-black">
            Home
          </Link>
          <Link href="/services" className="hover:text-aa-black">
            Services
          </Link>
          <Link href="/contact" className="hover:text-aa-black">
            Contact
          </Link>
        </div>
      </div>
      <div className="border-t border-aa-border py-4 text-center text-xs text-aa-muted">
        © {new Date().getFullYear()} Arihant Automation. All rights reserved.
      </div>
    </footer>
  );
}
