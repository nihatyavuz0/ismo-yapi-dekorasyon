"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/site";
import { useCallbackModal } from "../CallbackContext";

export function ServicesListSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { openModal } = useCallbackModal();

  return (
    <section className="bg-white py-[96px] lg:py-[120px]">
      <div className="ismo-container">
        {/* Centered Header (exact Nef .newsAndAnnouncements) */}
        <div className="text-center mb-14 lg:mb-20">
          <h2 className="text-[36px] sm:text-[46px] font-bold text-[#1d1d1b] leading-[1.15]">
            Uzmanlık Alanlarımız
          </h2>
          <div className="mt-4">
            <Link
              href="/hizmetler"
              className="ismo-arrow-link text-[#1d1d1b] hover:text-[#9a6d4f]"
            >
              <span>Tüm Hizmetler</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>

        {/* Minimalist Full-Width Hairline Divided Editorial Rows */}
        <div className="border-t border-[#d9d9d9]">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;
            return (
              <div
                key={service.id}
                className="border-b border-[#d9d9d9] transition-colors"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) =>
                      prev === service.id ? null : service.id
                    )
                  }
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="text-[18px] sm:text-[20px] font-normal leading-[1.55] text-[#232321] group-hover:text-[#9a6d4f] group-hover:translate-x-1.5 transition-all duration-300">
                    {service.title}
                  </span>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 text-[#1d1d1b] group-hover:text-[#9a6d4f] transition-transform duration-300 ${
                      isOpen ? "rotate-90 text-[#9a6d4f]" : ""
                    }`}
                    strokeWidth={1.6}
                  />
                </button>

                {isOpen && (
                  <div className="pb-7 pr-4 sm:pr-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-8">
                      <p className="text-[15px] leading-[1.75] text-[#55554f]">
                        {service.details}
                      </p>
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] text-[#434342]">
                        {service.scope.map((line) => (
                          <li key={line} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9a6d4f] shrink-0" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-4 md:text-right flex md:flex-col items-start md:items-end gap-4">
                      <button
                        type="button"
                        onClick={() => openModal(service.shortTitle)}
                        className="px-5 py-2.5 bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white text-[13px] font-semibold rounded-[4px] transition-colors cursor-pointer"
                      >
                        Keşif ve Fiyat Al
                      </button>
                      <Link
                        href={`/hizmetler#${service.id}`}
                        className="text-[13px] font-medium text-[#6b6b6b] hover:text-[#1d1d1b] underline underline-offset-4"
                      >
                        Hizmet Detayına Git
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
