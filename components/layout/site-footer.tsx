import Link from "next/link";
import { SiteLogo } from "@/components/brand/site-logo";

function IconSitemap({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3v4M12 11v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 7h12M6 7a3 3 0 1 1-3 3M18 7a3 3 0 1 0 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 21h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconGear({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.26.604.852.997 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconUser({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.5 20.5v-.5a5.5 5.5 0 0 1 11 0v.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L15 14l4 1.5v3a2 2 0 0 1-2.2 2C8.6 20.5 3.5 15.4 3.5 8.2A2 2 0 0 1 5.5 6h1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="m3 8 8.2 5.5a2 2 0 0 0 2.2 0L21 8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/our-projects", label: "Our Projects" },
] as const;

const supportLinks = [
  { href: "/contact", label: "Technical Support" },
  { href: "/about", label: "Documentation" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#041a33] text-white/85">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="inline-block rounded-md bg-white px-3 py-2.5 shadow-sm ring-1 ring-black/5">
              <SiteLogo />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
              Leading the industrial landscape with precision-engineered automation
              solutions and state-of-the-art sensor technologies.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                href="/#core-services"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#7eb8e8]/55 text-white transition hover:border-[#a3d4ff] hover:bg-white/5"
                aria-label="Services overview"
              >
                <IconSitemap className="h-5 w-5" />
              </Link>
              <Link
                href="/services"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#7eb8e8]/55 text-white transition hover:border-[#a3d4ff] hover:bg-white/5"
                aria-label="Services and capabilities"
              >
                <IconGear className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="flex h-10 w-10 items-center justify-center rounded border border-[#7eb8e8]/55 text-white transition hover:border-[#a3d4ff] hover:bg-white/5"
                aria-label="Contact us"
              >
                <IconUser className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-aa-lime">
              Quick links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-aa-lime">
              Support
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {supportLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-aa-lime">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex gap-3">
                <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                <span className="text-white/75">
                  C-203, HITARTH SOCIETY, CHARWADA ROAD, G.I.D.C, Vapi
                </span>
              </li>
              <li className="flex gap-3">
                <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                <a href="tel:+919898016055" className="text-white/75 hover:text-white">
                  +91-9898016055
                </a>
              </li>
              <li className="flex gap-3">
                <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                <a
                  href="mailto:arihantautovapi@gmail.com"
                  className="break-all text-white/75 hover:text-white"
                >
                  arihantautovapi@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-dotted border-[#6fa8d6]/55 pt-8 text-center text-[11px] font-medium uppercase leading-relaxed tracking-wide text-white/55 sm:text-xs">
          © {year} Arihant Automation. All rights reserved. Precision engineered.
        </div>
      </div>
    </footer>
  );
}
