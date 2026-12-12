"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/data/site";

export function ProjectsCarouselSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const realProjects = PROJECTS.filter((p) => p.isRealWork);

  const scrollByAmount = (dir: "left" | "right") => {
    if (!scrollerRef.current) return;
    const width = scrollerRef.current.clientWidth;
    const delta = Math.max(320, width * 0.65);
    scrollerRef.current.scrollBy({
      left: dir === "left" ? -delta : delta,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#1d1d1b] text-white py-[96px] lg:py-[120px] overflow-hidden">
      <div className="ismo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 40% Column (Nef .landSlider) */}
          <div className="lg:col-span-5 pr-0 lg:pr-6">
            <div className="flex items-center gap-3 text-[14px] tracking-[0.2em] uppercase text-white/80">
              <span className="font-semibold text-white">İSMO</span>
              <span className="h-4 w-[1px] bg-white/30" />
              <span className="font-light tracking-[0.26em]">UYGULAMALAR</span>
            </div>

            <h2 className="mt-7 text-[36px] sm:text-[44px] font-bold leading-[1.16] text-white">
              Mekanlarınıza Değer Katan İşçilik.
            </h2>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.75] text-[#d8d8d5]">
              Bursa genelinde gerçekleştirdiğimiz gerçek tadilat, alçı sıva,
              saten boya, ışık bandı ve dış cephe mantolama çalışmalarımızdan
              kareler.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <Link
                href="/hizmetler"
                className="ismo-arrow-link text-white hover:text-[#b59a88]"
              >
                <span>Hizmetlerimiz</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </Link>
              <Link
                href="/projeler"
                className="ismo-arrow-link text-white hover:text-[#b59a88]"
              >
                <span>Tüm Projeler</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Right 60% Carousel Column */}
          <div className="lg:col-span-7">
            <div
              ref={scrollerRef}
              className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
            >
              {realProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projeler?kategori=${encodeURIComponent(project.category)}`}
                  className="group relative shrink-0 w-[82%] sm:w-[340px] md:w-[360px] aspect-[4/3] bg-[#2a2a27] overflow-hidden snap-start"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#d8c4b6]">
                      {project.category} · {project.location}
                    </span>
                    <h3 className="mt-1 text-[17px] font-semibold text-white leading-snug">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* Dark Circular Navigation Controls below carousel (exact Nef pattern) */}
            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => scrollByAmount("left")}
                aria-label="Önceki uygulama"
                className="w-11 h-11 rounded-full border border-white/25 text-white hover:border-white hover:bg-white hover:text-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("right")}
                aria-label="Sonraki uygulama"
                className="w-11 h-11 rounded-full border border-white/25 text-white hover:border-white hover:bg-white hover:text-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
