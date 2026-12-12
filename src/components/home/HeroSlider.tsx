"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/site";

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next]);

  const current = HERO_SLIDES[index];

  return (
    <section
      className="relative w-full h-[88vh] min-h-[600px] max-h-[860px] bg-[#1d1d1b] overflow-hidden"
      aria-label="Öne Çıkan Uygulamalar"
    >
      {/* Background slides */}
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Restrained architectural scrim for crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/28 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 h-full ismo-container flex flex-col justify-between pt-[130px] pb-[56px]">
        <div className="max-w-[660px] my-auto">
          <div className="inline-block border border-white/55 px-3.5 py-1.5 text-[12px] font-medium tracking-[0.16em] text-white uppercase">
            {current.tag}
          </div>
          <h1 className="mt-5 text-[36px] sm:text-[48px] lg:text-[56px] font-bold text-white leading-[1.12] tracking-[0.01em]">
            {current.title}
          </h1>
          <p className="mt-4 max-w-[520px] text-[15px] sm:text-[16px] leading-[1.7] text-white/90 font-normal">
            {current.subtitle}
          </p>
        </div>

        {/* Bottom Controls: Exact Nef White Pill CTA + Circular Outlined Arrows + Center Dots */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <Link
              href={current.href}
              className="inline-flex items-center justify-center gap-3 h-[54px] px-8 rounded-full bg-white text-[#1d1d1b] text-[14px] font-semibold tracking-[0.02em] hover:bg-[#f4f4f2] transition-colors"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>

            <button
              type="button"
              onClick={prev}
              aria-label="Önceki slayt"
              className="w-[46px] h-[46px] rounded-full border border-white/60 text-white hover:bg-white hover:text-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Sonraki slayt"
              className="w-[46px] h-[46px] rounded-full border border-white/60 text-white hover:bg-white hover:text-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>

          {/* Center-bottom pagination dots */}
          <div
            className="flex items-center gap-2.5 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-[68px]"
            role="tablist"
            aria-label="Slayt seçimi"
          >
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`${i + 1}. slayt`}
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full border border-white transition-all cursor-pointer ${
                  i === index ? "bg-white scale-110" : "bg-transparent hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
