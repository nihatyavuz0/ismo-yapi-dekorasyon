import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Biz Kimiz | İSMO Yapı Dekorasyon Bursa",
  description:
    "2015 yılından bu yana edindiği saha tecrübesiyle Bursa'da faaliyet gösteren İSMO Yapı Dekorasyon (İSMO İnşaat — İsmail Acar) hakkında kurumsal bilgiler ve çalışma anlayışımız.",
};

const PRINCIPLES = [
  {
    title: "Yerinde Keşif ve Şeffaf Planlama",
    text: "Her işe başlamadan önce mekanı yerinde inceliyor, kullanılacak malzeme ve iş kalemlerini baştan netleştirerek sürpriz maliyetlerin önüne geçiyoruz.",
  },
  {
    title: "Temiz ve Özenli İşçilik",
    text: "Alçı sıva gönyesinden saten boya yüzey kalitesine, gizli ışık bandı kotundan dış cephe mantolama detaylarına kadar uzun ömürlü uygulamalar üretiyoruz.",
  },
  {
    title: "Söz Verilen Sürede Teslim",
    text: "Bursa genelinde yürüttüğümüz konut ve ticari tadilat işlerinde programa sadık kalıyor, mekanları kullanıma hazır ve düzenli biçimde teslim ediyoruz.",
  },
];

export default function HakkimizdaPage() {
  return (
    <div className="pt-[82px] bg-white">
      <section className="py-16 lg:py-24 border-b border-[#ededed]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#9a6d4f]">
              Biz Kimiz
            </p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold text-[#1d1d1b] leading-[1.15]">
              {COMPANY.name}
            </h1>
            <p className="mt-6 text-[16px] leading-[1.85] text-[#434342]">
              {COMPANY.foundedYear} yılından bu yana edindiği saha tecrübesiyle
              Bursa&apos;da faaliyet gösteren <strong>{COMPANY.name}</strong> (
              {COMPANY.legalName}), yaşam ve çalışma alanlarında güvenilir
              tadilat, iç mekan dekorasyonu ve dış cephe ısı yalıtım çözümleri
              sunar.
            </p>
            <p className="mt-4 text-[16px] leading-[1.85] text-[#55554f]">
              Her türlü tadilat işleri, saten boya, alçı sıva, kemerli alçıpan
              uygulamaları, gizli LED ışık bandı asma tavan ve dış cephe
              mantolama alanlarında doğrudan ustalık ve saha tecrübesiyle
              hizmet veriyoruz.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/projeler"
                className="px-7 py-3.5 bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white text-[14px] font-semibold rounded-[4px] transition-colors"
              >
                Uygulamalarımızı İnceleyin
              </Link>
              <a
                href={COMPANY.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ismo-arrow-link text-[#1d1d1b] hover:text-[#9a6d4f]"
              >
                <span>Facebook Sayfamız</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] bg-[#1d1d1b] p-4 rounded-[4px]">
              <img
                src={COMPANY.logoPath}
                alt="İSMO İnşaat — İsmail Acar Kurumsal Logo"
                className="w-full aspect-square object-cover"
              />
              <div className="pt-4 pb-1 px-2 flex items-center justify-between text-[12px] text-[#c8c8c3]">
                <span>{COMPANY.legalName}</span>
                <span>Bursa · {COMPANY.foundedYear}&apos;ten Beri</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Principles Band */}
      <section className="bg-[#1d1d1b] text-white py-20 lg:py-28">
        <div className="ismo-container">
          <h2 className="text-[30px] sm:text-[38px] font-bold">
            Çalışma Anlayışımız
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.title}
                className="border-t border-white/15 pt-7"
              >
                <span className="text-[12px] font-semibold tracking-[0.14em] text-[#b59a88]">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-[20px] font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.75] text-[#d4d4d0]">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
