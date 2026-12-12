"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICE_POINTS } from "@/data/site";
import { useCallbackModal } from "../CallbackContext";

export function ServicePointsSection() {
  const { openModal } = useCallbackModal();
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [selectedRegion, setSelectedRegion] = useState("Tümü");
  const [appliedCategory, setAppliedCategory] = useState("Tümü");
  const [appliedRegion, setAppliedRegion] = useState("Tümü");

  const categories = useMemo(
    () => ["Tümü", ...Array.from(new Set(SERVICE_POINTS.map((s) => s.category)))],
    []
  );
  const regions = useMemo(
    () => ["Tümü", ...Array.from(new Set(SERVICE_POINTS.map((s) => s.region)))],
    []
  );

  const filtered = useMemo(() => {
    return SERVICE_POINTS.filter((item) => {
      const catOk =
        appliedCategory === "Tümü" || item.category === appliedCategory;
      const regOk =
        appliedRegion === "Tümü" || item.region === appliedRegion;
      return catOk && regOk;
    });
  }, [appliedCategory, appliedRegion]);

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedCategory(selectedCategory);
    setAppliedRegion(selectedRegion);
  };

  return (
    <section className="bg-white pt-4 pb-[104px] lg:pb-[124px]">
      <div className="ismo-container">
        {/* Top Row: 32px regular heading + circular controls (exact Nef .salesOffices) */}
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[28px] sm:text-[32px] font-normal text-[#1d1d1b] leading-[1.25]">
            İletişim ve Hizmet Bölgeleri
          </h3>
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Tümü");
                setSelectedRegion("Tümü");
                setAppliedCategory("Tümü");
                setAppliedRegion("Tümü");
              }}
              aria-label="Tümünü Göster"
              className="w-10 h-10 rounded-full border border-[#e6e6e6] text-[#1d1d1b] hover:border-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Tümü");
                setSelectedRegion("Tümü");
                setAppliedCategory("Tümü");
                setAppliedRegion("Tümü");
              }}
              aria-label="Sonraki"
              className="w-10 h-10 rounded-full border border-[#e6e6e6] text-[#1d1d1b] hover:border-[#1d1d1b] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Nef-Style Inline Filter Bar */}
        <form
          onSubmit={handleFilter}
          className="mt-7 border border-[#ededed] rounded-[4px] bg-white p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
        >
          <div className="flex-1 sm:border-r border-[#ededed] px-3 py-1.5">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Hizmet Kategorisi Seçiniz"
              className="w-full text-[14px] text-[#434342] bg-transparent outline-none cursor-pointer"
            >
              <option value="Tümü">Kategori Seçiniz (Tümü)</option>
              {categories
                .filter((c) => c !== "Tümü")
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>

          <div className="flex-1 px-3 py-1.5">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              aria-label="Bölge Seçiniz"
              className="w-full text-[14px] text-[#434342] bg-transparent outline-none cursor-pointer"
            >
              <option value="Tümü">Bölge Seçiniz (Bursa Geneli)</option>
              {regions
                .filter((r) => r !== "Tümü")
                .map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
            </select>
          </div>

          <button
            type="submit"
            className="sm:ml-3 px-8 h-[42px] bg-[#b59a88] hover:bg-[#9a6d4f] text-white text-[14px] font-medium rounded-[4px] transition-colors cursor-pointer shrink-0"
          >
            Ara
          </button>
        </form>

        {/* 4-Column Clean White Bordered Cards (exact Nef .salesOfficesCard) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="border border-[#e6e6e6] rounded-[8px] bg-white px-7 pt-9 pb-7 flex flex-col justify-between min-h-[324px] hover:border-[#d0d0ce] transition-colors"
            >
              <div>
                <h4 className="text-[20px] font-bold text-[#1d1d1b] leading-[1.3]">
                  {card.title}
                </h4>

                <p className="mt-5 text-[13.5px] leading-[1.65] text-[#595959] whitespace-pre-line">
                  {card.address}
                </p>

                <p className="mt-4 text-[13px] leading-[1.6] text-[#1d1d1b]">
                  <strong className="font-semibold">Çalışma Saatleri:</strong>{" "}
                  <span className="text-[#595959]">{card.hours}</span>
                </p>

                <div className="mt-2.5 text-[13px] break-all">
                  {card.email.includes("@") ? (
                    <a
                      href={`mailto:${card.email}`}
                      className="text-[#2d91ee] hover:underline"
                    >
                      {card.email}
                    </a>
                  ) : (
                    <a
                      href={card.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2d91ee] hover:underline"
                    >
                      {card.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-7">
                {card.isCallback ? (
                  <button
                    type="button"
                    onClick={() => openModal(card.category)}
                    className="w-full h-[46px] border border-[#e6e6e6] hover:border-[#1d1d1b] rounded-[4px] text-[14px] font-medium text-[#1d1d1b] transition-colors cursor-pointer"
                  >
                    {card.ctaLabel}
                  </button>
                ) : (
                  <a
                    href={card.ctaHref}
                    target={card.isExternal ? "_blank" : undefined}
                    rel={card.isExternal ? "noopener noreferrer" : undefined}
                    className="w-full h-[46px] border border-[#e6e6e6] hover:border-[#1d1d1b] rounded-[4px] text-[14px] font-medium text-[#1d1d1b] flex items-center justify-center transition-colors"
                  >
                    {card.ctaLabel}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 py-10 text-center border border-[#ededed] rounded-[8px] text-[14px] text-[#6b6b6b]">
            Seçtiğiniz filtreye uygun kayıt bulunamadı.{" "}
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Tümü");
                setSelectedRegion("Tümü");
                setAppliedCategory("Tümü");
                setAppliedRegion("Tümü");
              }}
              className="text-[#9a6d4f] font-medium underline ml-1 cursor-pointer"
            >
              Tümünü göster
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
