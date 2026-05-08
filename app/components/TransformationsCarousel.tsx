"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const GALLERY = [
  { src: "/images/ba1.jpeg", alt: "Transformación 1 — Antes y Después" },
  { src: "/images/ba2.jpeg", alt: "Transformación 2 — Antes y Después" },
  { src: "/images/ba3.jpeg", alt: "Transformación 3 — Antes y Después" },
  { src: "/images/ba4.jpeg", alt: "Transformación 4 — Antes y Después" },
  { src: "/images/ba5.jpeg", alt: "Transformación 5 — Antes y Después" },
  { src: "/images/ba6.jpeg", alt: "Transformación 6 — Antes y Después" },
  { src: "/images/ba7.jpeg", alt: "Transformación 7 — Antes y Después" },
  { src: "/images/ba8.jpeg", alt: "Transformación 8 — Antes y Después" },
  { src: "/images/ba9.jpeg", alt: "Transformación 9 — Antes y Después" },
];

export function TransformationsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 16 : 320;
    el.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Track */}
      <div
        ref={scrollRef}
        onScroll={updateArrows}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {GALLERY.map(({ src, alt }, i) => (
          <div
            key={src}
            data-card=""
            className="group snap-start shrink-0 w-[78vw] sm:w-[44vw] lg:w-[calc(33.333%-11px)] aspect-square rounded-2xl overflow-hidden relative bg-zinc-200"
          >
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 33vw"
              loading={i < 3 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091830]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 inset-x-3 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="bg-black/70 text-white text-[10px] font-display tracking-widest px-2.5 py-1 rounded-full uppercase">
                Antes
              </span>
              <span className="bg-[#C9A84C] text-[#091830] text-[10px] font-display font-bold tracking-widest px-2.5 py-1 rounded-full uppercase">
                Después
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        disabled={!canLeft}
        aria-label="Transformación anterior"
        className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#091830] border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] shadow-lg cursor-pointer hover:bg-[#152A50] hover:border-[#C9A84C] disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button
        onClick={() => scroll("right")}
        disabled={!canRight}
        aria-label="Transformación siguiente"
        className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#091830] border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] shadow-lg cursor-pointer hover:bg-[#152A50] hover:border-[#C9A84C] disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-200"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}
