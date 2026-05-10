"use client";

import { useState } from "react";

const industries = [
  "Automotive",
  "Chemical",
  "Pharmaceutical",
  "Food & Beverage",
  "General Manufacturing",
  "Other",
] as const;

type Status = "idle" | "loading" | "success" | "error";

function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L15 14l4 1.5v3a2 2 0 0 1-2.2 2C8.6 20.5 3.5 15.4 3.5 8.2A2 2 0 0 1 5.5 6h1Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m3 8 8.2 5.5a2 2 0 0 0 2.2 0L21 8" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function GetInTouch() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      industry: (form.elements.namedItem("industry") as HTMLSelectElement).value,
      body: (form.elements.namedItem("body") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
      setMessage("Message sent. We will get back to you shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <section
      id="get-in-touch"
      className="border-b border-aa-border bg-[#eceff3] py-16 md:py-20 lg:py-24"
      aria-labelledby="get-in-touch-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <h2
              id="get-in-touch-heading"
              className="text-3xl font-bold tracking-tight text-aa-navy md:text-4xl"
            >
              Get In Touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-aa-service-muted md:text-lg">
              Ready to automate? Contact our experts for a customized quote or technical
              consultation.
            </p>

            <ul className="mt-10 space-y-8">
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#2d7a3e] shadow-sm ring-1 ring-black/5">
                  <IconPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-aa-navy">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-aa-service-muted md:text-base">
                    C-203, HITARTH SOCIETY, CHARWADA ROAD, G.I.D.C,
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#2d7a3e] shadow-sm ring-1 ring-black/5">
                  <IconPhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-aa-navy">Mobile</p>
                  <a
                    href="tel:+919898016055"
                    className="mt-1 block text-sm text-aa-service-muted underline-offset-2 hover:text-aa-navy hover:underline md:text-base"
                  >
                    +91-9898016055
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#2d7a3e] shadow-sm ring-1 ring-black/5">
                  <IconMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-aa-navy">Email</p>
                  <a
                    href="mailto:arihantautovapi@gmail.com"
                    className="mt-1 block break-all text-sm text-aa-service-muted underline-offset-2 hover:text-aa-navy hover:underline md:text-base"
                  >
                    arihantautovapi@gmail.com
                  </a>
                </div>
              </li>
            </ul>

            <div
              className="mt-10 flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-aa-border bg-[#e2e6ec] px-4 py-8 text-center text-sm font-medium text-aa-muted"
              role="note"
            >
              [ Google Map Placeholder for G.I.D.C Vapi ]
            </div>
          </div>

          <div className="rounded-2xl border border-aa-border/80 bg-aa-white p-6 shadow-lg sm:p-8 md:p-10">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="git-name" className="text-sm font-medium text-aa-service-muted">
                  Name
                </label>
                <input
                  id="git-name"
                  name="name"
                  required
                  autoComplete="name"
                  className="mt-2 w-full rounded-lg border border-aa-border bg-aa-white px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-navy focus:ring-2 focus:ring-aa-navy/20"
                />
              </div>
              <div>
                <label htmlFor="git-email" className="text-sm font-medium text-aa-service-muted">
                  Email
                </label>
                <input
                  id="git-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 w-full rounded-lg border border-aa-border bg-aa-white px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-navy focus:ring-2 focus:ring-aa-navy/20"
                />
              </div>
              <div>
                <label htmlFor="git-industry" className="text-sm font-medium text-aa-service-muted">
                  Industry
                </label>
                <select
                  id="git-industry"
                  name="industry"
                  defaultValue={industries[0]}
                  className="mt-2 w-full rounded-lg border border-aa-border bg-aa-white px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-navy focus:ring-2 focus:ring-aa-navy/20"
                >
                  {industries.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="git-body" className="text-sm font-medium text-aa-service-muted">
                  Message
                </label>
                <textarea
                  id="git-body"
                  name="body"
                  required
                  rows={5}
                  className="mt-2 w-full resize-y rounded-lg border border-aa-border bg-aa-white px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-navy focus:ring-2 focus:ring-aa-navy/20"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-2 w-full rounded-lg bg-aa-navy py-3.5 text-sm font-semibold text-white transition hover:bg-[#003a70] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
              {message ? (
                <p
                  className={`text-center text-sm ${status === "error" ? "text-red-600" : "text-[#2d7a3e]"}`}
                  role="status"
                >
                  {message}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
