import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/site";

export function BrandStatementSection() {
  return (
    <section className="bg-white py-[96px] lg:py-[120px]">
      <div className="ismo-container">
        {/* Top Row: Large modest editorial statement + right-aligned Keşfet -> (Nef .information) */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <h2 className="text-[26px] sm:text-[32px] lg:text-[36px] font-normal leading-[1.48] text-[#1d1d1b] max-w-[780px] tracking-[0.005em]">
            {COMPANY.foundedYear} yılından bu yana edindiğimiz tecrübeyle
            Bursa&apos;da her detayı özenle planlayarak, temiz işçilik ve kalıcı
            çözümlerle ince düşünülmüş yaşam alanları inşa ediyoruz.
          </h2>
          <div className="shrink-0 lg:pt-2">
            <Link
              href="/hakkimizda"
              className="ismo-arrow-link text-[#1d1d1b] hover:text-[#9a6d4f]"
            >
              <span>Keşfet</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>

        {/* Full-Width 16:9 Real Completed Application Showcase */}
        <div className="mt-12 lg:mt-16">
          <div className="relative w-full aspect-[16/9] bg-[#1d1d1b] overflow-hidden">
            <img
              src="/images/fb/cover-tavan.jpg"
              alt="İSMO Yapı Dekorasyon — Bursa Asma Tavan ve Gizli Işık Bandı Uygulaması"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
              <div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-white/75">
                  Tamamlanan Uygulama · Bursa
                </p>
                <p className="text-[16px] sm:text-[18px] font-medium mt-0.5">
                  Kademeli Alçıpan Asma Tavan ve Gizli LED Işık Bandı
                </p>
              </div>
              <span className="text-[13px] text-white/80">
                {COMPANY.legalName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
