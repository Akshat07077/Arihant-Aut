"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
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
      setMessage("Thanks — we received your message.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <section id="contact" className="pb-20 sm:pb-24">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-aa-blue sm:text-4xl">
            Send us a message
          </h2>
          <p className="mt-4 text-lg text-aa-muted">
            Tell us about your project or request a quote. We will get back to you
            shortly.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-aa-border bg-aa-white p-8 shadow-sm"
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium text-aa-black">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className="mt-2 w-full rounded-xl border border-aa-border bg-aa-search-bg px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-lime focus:ring-2 focus:ring-aa-lime/30"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-aa-black">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-2 w-full rounded-xl border border-aa-border bg-aa-search-bg px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-lime focus:ring-2 focus:ring-aa-lime/30"
            />
          </div>
          <div>
            <label htmlFor="body" className="text-sm font-medium text-aa-black">
              Message
            </label>
            <textarea
              id="body"
              name="body"
              required
              rows={4}
              className="mt-2 w-full resize-y rounded-xl border border-aa-border bg-aa-search-bg px-4 py-3 text-sm text-aa-black outline-none transition focus:border-aa-lime focus:ring-2 focus:ring-aa-lime/30"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-aa-lime px-6 py-3 text-sm font-semibold text-white transition hover:bg-aa-lime-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>
          {message ? (
            <p
              className={`text-sm ${status === "error" ? "text-red-600" : "text-[#2d7a3e]"}`}
              role="status"
            >
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
