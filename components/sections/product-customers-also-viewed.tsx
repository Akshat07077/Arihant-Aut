"use client";

import type { RelatedProduct } from "@/lib/product-detail";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d={dir === "left" ? "M11 5l-5 5 5 5" : "M9 5l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductCustomersAlsoViewed({ items }: { items: RelatedProduct[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 4);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
    };
  }, [items, updateArrows]);

  const scrollStep = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-related-card]");
    const gap = 16;
    const step = firstCard ? firstCard.offsetWidth + gap : 280;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="border-b border-aa-border bg-[#f0f4f8] py-14 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-xl font-bold text-aa-navy sm:text-2xl">Customers also viewed</h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Scroll products left"
              disabled={!canPrev}
              onClick={() => scrollStep(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-aa-border bg-aa-white text-aa-navy shadow-sm transition hover:bg-[#eef2f7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              aria-label="Scroll products right"
              disabled={!canNext}
              onClick={() => scrollStep(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-aa-border bg-aa-white text-aa-navy shadow-sm transition hover:bg-[#eef2f7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Chevron dir="right" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <Link
              key={item.href + item.title}
              href={item.href}
              data-related-card
              className="group flex w-[min(100%,260px)] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-aa-border/80 bg-aa-white shadow-sm ring-1 ring-black/[0.03] transition hover:border-aa-navy/25 hover:shadow-md sm:w-[240px] md:w-[252px] lg:w-[calc((100%-3rem)/4)] lg:min-w-0 lg:max-w-none"
            >
              <div className="relative aspect-square bg-[#f3f4f6]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 252px, 25vw"
                  className="object-cover transition group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#6b7c2e]">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-aa-navy group-hover:underline group-hover:decoration-aa-navy/30">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-aa-service-muted">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
