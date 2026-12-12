import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | İSMO Yapı Dekorasyon Bursa",
  description:
    "Her türlü tadilat işleri, saten boya, alçı sıva, mantolama ısı yalıtım ve gizli ışık bandı uygulamaları — Bursa.",
};

export default function HizmetlerPage() {
  return (
    <div className="pt-[82px] bg-white">
      {/* Page Title Header */}
      <section className="py-16 lg:py-24 border-b border-[#ededed]">
        <div className="ismo-container">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#9a6d4f]">
            Hizmetlerimiz · {COMPANY.city}
          </p>
          <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold text-[#1d1d1b] leading-[1.15] max-w-[760px]">
            İç Mekandan Dış Cepheye Eksiksiz Yapı ve Dekorasyon İşçiliği
          </h1>
          <p className="mt-5 text-[16px] leading-[1.8] text-[#55554f] max-w-[680px]">
            İSMO Yapı Dekorasyon olarak tüm tadilat, saten boya, alçı sıva, dış
            cephe mantolama ve ışık bandı işlerini ölçülü, temiz ve planlı bir
            süreçle teslim ediyoruz.
          </p>
        </div>
      </section>

      {/* Alternating Service Detail Bands */}
      <div>
        {SERVICES.map((service, idx) => {
          const isDark = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-[84px] lg:py-[112px] scroll-mt-[82px] ${
                isDark
                  ? "bg-[#1d1d1b] text-white"
                  : "bg-white text-[#1d1d1b]"
              }`}
            >
              <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-6 ${
                    isDark ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="aspect-[16/11] overflow-hidden bg-[#2b2b28]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isDark ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#b59a88]">
                    0{idx + 1} / Hizmet Alanı
                  </span>
                  <h2
                    className={`mt-3 text-[28px] sm:text-[34px] font-bold leading-[1.22] ${
                      isDark ? "text-white" : "text-[#1d1d1b]"
                    }`}
                  >
                    {service.title}
                  </h2>
                  <p
                    className={`mt-5 text-[15.5px] leading-[1.8] ${
                      isDark ? "text-[#dcdcd8]" : "text-[#55554f]"
                    }`}
                  >
                    {service.details}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.scope.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-3 text-[14.5px] ${
                          isDark ? "text-[#e6e6e6]" : "text-[#333330]"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9a6d4f] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <a
                      href={COMPANY.phoneHref}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-[4px] text-[14px] font-semibold transition-colors ${
                        isDark
                          ? "bg-[#9a6d4f] hover:bg-[#815733] text-white"
                          : "bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white"
                      }`}
                    >
                      <Phone className="w-4 h-4" />
                      <span>{COMPANY.phoneDisplay}</span>
                    </a>
                    <Link
                      href="/iletisim"
                      className={`ismo-arrow-link ${
                        isDark
                          ? "text-white hover:text-[#b59a88]"
                          : "text-[#1d1d1b] hover:text-[#9a6d4f]"
                      }`}
                    >
                      <span>Ücretsiz Keşif Al</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
