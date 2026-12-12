"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { X, ArrowRight, MapPin } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/site";
import { useCallbackModal } from "./CallbackContext";

const CATEGORIES: ProjectCategory[] = [
  "Tümü",
  "Asma Tavan & Işık Bandı",
  "Alçı Sıva & Boya",
  "Dış Cephe & Mantolama",
  "Anahtar Teslim Tadilat",
];

export function ProjectsClient() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("kategori") as ProjectCategory) || "Tümü";
  const validInitial = CATEGORIES.includes(initialCat) ? initialCat : "Tümü";

  const [category, setCategory] = useState<ProjectCategory>(validInitial);
  const [statusFilter, setStatusFilter] = useState<string>("Tümü");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const { openModal } = useCallbackModal();

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = category === "Tümü" || p.category === category;
      const stOk = statusFilter === "Tümü" || p.status === statusFilter;
      return catOk && stOk;
    });
  }, [category, statusFilter]);

  return (
    <div className="pt-[82px]">
      {/* Exact Nef Dark Top Filter Strip (/projeler/nef-konut/ layout) */}
      <div className="bg-[#1d1d1b] py-7">
        <div className="ismo-container flex justify-center">
          <div className="w-full max-w-[760px] bg-white rounded-[4px] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#e6e6e6]">
            <div className="px-5 py-3.5">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                aria-label="Kategori Seçin"
                className="w-full text-[14px] text-[#1d1d1b] bg-transparent outline-none cursor-pointer"
              >
                <option value="Tümü">Kategori Seçin (Tümü)</option>
                {CATEGORIES.filter((c) => c !== "Tümü").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="px-5 py-3.5">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Durum Seçin"
                className="w-full text-[14px] text-[#1d1d1b] bg-transparent outline-none cursor-pointer"
              >
                <option value="Tümü">Durum Seçin (Tümü)</option>
                <option value="Tamamlandı">Tamamlandı</option>
                <option value="Uygulama Aşaması">Uygulama Aşaması</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Status / Category Pills (exact Nef #b59a88 active pill) */}
      <div className="bg-white pt-10 pb-20 lg:pb-28">
        <div className="ismo-container">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#b59a88] text-white border border-[#b59a88]"
                      : "bg-white text-[#434342] border border-[#e6e6e6] hover:border-[#b59a88]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 2-Column Large Sharp-Edged Architectural Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="group relative aspect-[16/11] bg-[#1d1d1b] overflow-hidden text-left block w-full cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

                <div className="absolute top-5 left-6 right-6 flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium tracking-[0.14em] uppercase text-white/90">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-medium px-2.5 py-1 bg-black/45 text-white/90">
                    {project.location} · {project.year}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-[20px] sm:text-[22px] font-bold text-white leading-snug">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-white/80 line-clamp-2 max-w-[460px]">
                    {project.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-[#6b6b6b] border border-[#ededed]">
              Bu filtreye uygun uygulama bulunamadı.
            </div>
          )}
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white max-w-[820px] w-full rounded-[4px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#1d1d1b]">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-[#9a6d4f] font-semibold">
                  <span>{activeProject.category}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeProject.location} ({activeProject.year})
                  </span>
                </div>
                <h3 className="mt-2 text-[22px] font-bold text-[#1d1d1b]">
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#55554f] max-w-[500px]">
                  {activeProject.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const cat = activeProject.category;
                  setActiveProject(null);
                  openModal(cat);
                }}
                className="shrink-0 px-6 py-3 bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white text-[13.5px] font-semibold rounded-[4px] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Benzer İş İçin Teklif Al</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
