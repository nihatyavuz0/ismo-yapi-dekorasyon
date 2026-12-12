"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCallbackModal } from "../CallbackContext";

export function CraftsmanshipSection() {
  const { openModal } = useCallbackModal();

  return (
    <section
      id="surec"
      className="relative bg-[#1d1d1b] text-white pt-[96px] lg:pt-[116px] pb-[110px] lg:pb-[136px] overflow-hidden"
    >
      <div className="ismo-container relative z-10">
        {/* Bold Uppercase Display Heading (exact Nef Foldhome style) */}
        <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-bold uppercase tracking-[0.02em] leading-[1.18] text-white">
          ANAHTAR TESLİM TADİLAT : İSMO YAPI
        </h2>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Overlapping Two-Photo Composition (exact Nef Foldhome visual) */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16">
            <div className="w-[82%] aspect-[4/3] overflow-hidden bg-[#2b2b28]">
              <img
                src="/images/editorial/hero-living.jpg"
                alt="Tamamlanmış salon saten boya, duvar çıtalama ve ışık bandı"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>
            <div className="w-[54%] aspect-[4/3] overflow-hidden bg-[#2b2b28] absolute right-0 bottom-0 shadow-[0_14px_34px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
              <img
                src="/images/fb/project-1.jpg"
                alt="İSMO Yapı Dekorasyon kemerli alçıpan ve ince sıva uygulaması"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>
          </div>

          {/* Right Editorial Copy Column */}
          <div className="lg:col-span-6 lg:pl-12 max-w-[540px]">
            <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#e6e6e6] font-normal">
              İSMO Yapı Dekorasyon olarak Bursa genelinde daire, müstakil ev ve
              iş yerlerinin tüm tadilat süreçlerini baştan sona planlıyoruz.
              Ücretsiz yerinde keşif ile ihtiyaçları netleştiriyor; duvar örme
              ve tesisat hazırlığından alçı sıva, saten boya, asma tavan ışık
              bandı ve dış cephe mantolamaya kadar her aşamayı tek ekip
              sorumluluğuyla yürütüyoruz.
            </p>

            <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#e6e6e6] font-normal">
              Gereksiz masraf çıkarmadan, doğru malzeme ve temiz işçilik
              anlayışıyla söz verdiğimiz sürede teslimat yapıyoruz. Küçük bir
              boya yenilemesinden komple anahtar teslim tadilata kadar her
              projede aynı özeni gösteriyoruz.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => openModal("Anahtar Teslim Tadilat")}
                className="ismo-arrow-link text-white hover:text-[#b59a88] cursor-pointer"
              >
                <span>Ücretsiz Keşif Talep Et</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Outlined Watermark (exact Nef Foldhome architectural touch) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 right-0 -bottom-6 overflow-hidden flex justify-center"
      >
        <span
          className="text-[130px] sm:text-[190px] lg:text-[240px] font-bold tracking-[0.06em] leading-none lowercase"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.06)",
          }}
        >
          ismoyapi
        </span>
      </div>
    </section>
  );
}
