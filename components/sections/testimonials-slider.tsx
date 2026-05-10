"use client";

import { useCallback, useEffect, useState } from "react";

const slides = [
  {
    quote:
      "Arihant Automation transformed our production line with their custom sensor solutions. Their technical expertise and responsive support are unmatched in the industry.",
    author: "Operations Manager, G.I.D.C Vapi",
  },
  {
    quote:
      "From PLC integration to field commissioning, the team delivered on schedule with clear documentation and hands-on training for our operators.",
    author: "Plant Head, Chemical Processing Unit",
  },
  {
    quote:
      "Reliable sourcing for Banner products and practical engineering support—exactly what we needed to standardize safety and sensing across two sites.",
    author: "Maintenance Lead, Pharmaceutical Sector",
  },
];

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M6 36V20.5c0-6.5 3.5-11 10-14L20 9c-4 2.5-6 6-6 10.5h8V36H6Zm26 0V20.5c0-6.5 3.5-11 10-14L46 9c-4 2.5-6 6-6 10.5h8V36H32Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  const go = useCallback((dir: -1 | 1) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, []);

  const active = slides[index];

  return (
    <section
      id="testimonials"
      className="border-b border-aa-border bg-aa-white py-16 md:py-20 lg:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <h2 id="testimonials-heading" className="sr-only">
          Testimonials
        </h2>

        <div className="border-2 border-[#a3c8eb] bg-aa-white px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-14">
          <div className="relative border-2 border-dashed border-[#9ec5e8] px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14">
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#c5ddf5] bg-white text-aa-navy shadow-sm transition hover:bg-[#f0f7fc] sm:left-2 md:h-11 md:w-11"
              aria-label="Previous testimonial"
            >
              <span className="text-lg leading-none" aria-hidden>
                ‹
              </span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#c5ddf5] bg-white text-aa-navy shadow-sm transition hover:bg-[#f0f7fc] sm:right-2 md:h-11 md:w-11"
              aria-label="Next testimonial"
            >
              <span className="text-lg leading-none" aria-hidden>
                ›
              </span>
            </button>

            <div
              className="mx-auto max-w-3xl text-center transition-opacity duration-300 ease-out"
              key={index}
              role="region"
              aria-live="polite"
              aria-roledescription="slide"
              aria-label={`Testimonial ${index + 1} of ${slides.length}`}
            >
              <QuoteMark className="mx-auto h-9 w-12 text-aa-lime sm:h-10 sm:w-14" />
              <blockquote className="mt-6 text-base italic leading-relaxed text-[#4a4a4a] sm:text-lg md:text-xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <p className="mt-8 text-sm font-bold text-aa-navy sm:text-base md:text-lg">
                {active.author}
              </p>
            </div>

            <div className="mt-10 flex justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full transition sm:h-3 sm:w-3 ${
                    i === index
                      ? "scale-110 bg-aa-lime"
                      : "bg-[#c5ddf5] hover:bg-[#9ec5e8]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
