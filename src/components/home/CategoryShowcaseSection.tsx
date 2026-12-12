import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    title: "İÇ MEKAN",
    subtitle: "Anahtar Teslim Tadilat · Saten Boya · Alçı Sıva · Işık Bandı",
    image: "/images/editorial/showcase-arch.jpg",
    href: "/projeler?kategori=Al%C3%A7%C4%B1%20S%C4%B1va%20%26%20Boya",
  },
  {
    title: "DIŞ CEPHE",
    subtitle: "Mantolama · Isı Yalıtım · Cephe Sıva & Yenileme",
    image: "/images/editorial/hero-facade.jpg",
    href: "/projeler?kategori=D%C4%B1%C5%9F%20Cephe%20%26%20Mantolama",
  },
];

export function CategoryShowcaseSection() {
  return (
    <section className="bg-white py-[96px] lg:py-[120px]">
      <div className="ismo-container">
        {/* Centered Header Stack (Nef .nefHousing) */}
        <div className="text-center mb-14 lg:mb-16">
          <h2 className="text-[36px] sm:text-[46px] font-bold text-[#1d1d1b] leading-[1.15]">
            İSMO Yapı Çözümleri
          </h2>
          <div className="mt-4">
            <Link
              href="/hizmetler"
              className="ismo-arrow-link text-[#1d1d1b] hover:text-[#9a6d4f]"
            >
              <span>Keşfet</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>

        {/* 2-Column Equal Sharp-Edged Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[67/46] overflow-hidden bg-[#1d1d1b] block"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/32 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="text-[28px] sm:text-[36px] font-light tracking-[0.2em] text-white uppercase">
                  {cat.title}
                </span>
                <span className="mt-2.5 text-[13px] text-white/85 font-normal max-w-[360px]">
                  {cat.subtitle}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
