import Link from "next/link";
import type { DocumentLink, ProductDetailBody } from "@/lib/product-detail";

function accentBar(accent: "green" | "blue" | "amber") {
  if (accent === "green") return "bg-emerald-500";
  if (accent === "blue") return "bg-sky-500";
  return "bg-amber-400";
}

function DocIcon({ kind }: { kind: DocumentLink["kind"] }) {
  if (kind === "pdf") {
    return (
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-600 text-[10px] font-bold text-white"
        aria-hidden
      >
        PDF
      </span>
    );
  }
  if (kind === "cad") {
    return (
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-aa-navy text-[10px] font-bold text-white"
        aria-hidden
      >
        CAD
      </span>
    );
  }
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#2d7a3e] text-[10px] font-bold text-white"
      aria-hidden
    >
      CE
    </span>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M10 3v10m0 0 3.5-3.5M10 13 6.5 9.5M4 17h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductDetailOverview({ body }: { body: ProductDetailBody }) {
  return (
    <section className="border-b border-aa-border bg-aa-white py-14 md:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[1fr_min(100%,340px)] lg:items-start lg:gap-14 xl:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-aa-navy sm:text-2xl">Product overview</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-aa-service-muted sm:text-base">
            {body.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h2 className="mt-12 text-xl font-bold text-aa-navy sm:text-2xl">
            Technical specifications
          </h2>
          <div className="mt-5 overflow-hidden rounded-lg border border-aa-border">
            <table className="w-full border-collapse text-left text-sm">
              <tbody>
                {body.techTable.map((row) => (
                  <tr key={row.label} className="border-b border-aa-border last:border-b-0">
                    <th
                      scope="row"
                      className="w-[42%] border-r border-aa-border bg-[#fafafa] px-4 py-3 font-semibold text-aa-black sm:w-[40%] sm:px-5 sm:py-3.5"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-aa-service-muted sm:px-5 sm:py-3.5">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-8 lg:max-w-none">
          <div className="relative overflow-hidden rounded-2xl bg-aa-navy px-5 py-6 shadow-lg sm:px-6 sm:py-7">
            <div
              className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 opacity-[0.12]"
              aria-hidden
            >
              <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-sky-200">
                <path
                  d="M20 90h80M30 70h60M40 50h40M50 30h20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect x="55" y="15" width="20" height="28" rx="2" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="relative z-10 text-lg font-bold text-white">Advanced tech</h3>
            <ul className="relative z-10 mt-5 space-y-4">
              {body.advancedTech.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span
                    className={`mt-0.5 w-1 shrink-0 rounded-full ${accentBar(item.accent)}`}
                    aria-hidden
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-white/90">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-white/80">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="databook">
            <h3 className="text-lg font-bold text-aa-navy">Documentation</h3>
            <nav className="mt-4 flex flex-col gap-3" aria-label="Product downloads">
              {body.documents.map((doc) => (
                <Link
                  key={doc.label}
                  href={doc.href}
                  className="flex items-center gap-3 rounded-lg border border-aa-border bg-[#eef1f5] px-4 py-3 transition hover:border-aa-navy/30 hover:bg-[#e8ecf2]"
                >
                  <DocIcon kind={doc.kind} />
                  <span className="min-w-0 flex-1 text-sm font-semibold text-aa-navy">{doc.label}</span>
                  <DownloadIcon className="h-5 w-5 shrink-0 text-aa-navy" />
                  <span className="sr-only">Download</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
