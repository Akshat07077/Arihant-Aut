import Image from "next/image";
import Link from "next/link";

const PANEL_IMAGE =
  "https://images.unsplash.com/photo-1621905251189-0fcc1cac3225?auto=format&fit=crop&q=82&w=1400";

function IconCable({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8 14h6v4H8v-4Zm18 0h6v4h-6v-4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M14 16c2.5 2.5 9.5 2.5 12 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M11 18v6c0 2 1.5 3.5 3.5 3.5h11c2 0 3.5-1.5 3.5-3.5v-6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function IconExternal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M13 3h4v4M7 13 17 3M8 3H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tags = ["IEC Standards", "IP65 Protection", "Custom Enclosures"] as const;

export function CustomizedControlPanels() {
  return (
    <section
      className="border-b border-aa-border bg-aa-white py-16 md:py-20 lg:py-24"
      aria-labelledby="control-panels-heading"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 xl:gap-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5">
          <Image
            src={PANEL_IMAGE}
            alt="Industrial electrical control panel with organized wiring and terminal blocks"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={false}
          />
        </div>

        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center text-[#2d7a3e]">
              <IconCable className="h-9 w-9" />
            </span>
            <span className="h-px flex-1 bg-aa-border" aria-hidden />
          </div>

          <h2
            id="control-panels-heading"
            className="mt-8 text-3xl font-bold leading-tight tracking-tight text-aa-navy md:text-4xl"
          >
            Customized Control Panels
          </h2>
          <p className="mt-5 text-base leading-relaxed text-aa-service-muted md:text-lg">
            In-house design and fabrication of LV switchgear, PCC, MCC, and specialized
            automation control desks adhering to international standards.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-aa-border/80 bg-[#eef1f5] px-4 py-2 text-sm font-medium text-aa-muted"
              >
                {tag}
              </li>
            ))}
          </ul>

          <Link
            href="/products"
            className="mt-10 inline-flex items-center gap-3 rounded-lg bg-aa-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#003a70]"
          >
            View Panel Solutions
            <IconExternal className="h-5 w-5 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
