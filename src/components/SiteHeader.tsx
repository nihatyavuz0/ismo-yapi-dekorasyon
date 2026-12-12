"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X, ArrowRight, MessageCircle, MapPin, Mail } from "lucide-react";
import { COMPANY } from "@/data/site";
import { useCallbackModal } from "./CallbackContext";

const NAV_LINKS = [
  { label: "Biz Kimiz", href: "/hakkimizda" },
  { label: "Hizmetlerimiz", href: "/hizmetler" },
  { label: "Uygulamalar", href: "/projeler" },
  { label: "Süreç", href: "/#surec" },
  { label: "İletişim", href: "/iletisim" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { openModal } = useCallbackModal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const solid = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          solid
            ? "bg-white text-[#1d1d1b] border-b border-[#ededed] shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
            : "bg-gradient-to-b from-black/55 via-black/25 to-transparent text-white"
        }`}
      >
        <div className="ismo-container h-[82px] flex items-center justify-between gap-6">
          {/* Left: Exact Facebook Profile Logo + Clean Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="İSMO Yapı Dekorasyon Ana Sayfa"
          >
            <img
              src={COMPANY.logoPath}
              alt="İSMO İnşaat — İsmail Acar Logo"
              className={`w-11 h-11 object-cover rounded-[4px] transition-all duration-300 ${
                solid
                  ? "ring-1 ring-[#1d1d1b]/15"
                  : "ring-1 ring-white/25 shadow-sm"
              }`}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`text-[18px] font-semibold tracking-[0.06em] ${
                  solid ? "text-[#1d1d1b]" : "text-white"
                }`}
              >
                İSMO
              </span>
              <span
                className={`text-[10px] font-medium tracking-[0.14em] uppercase mt-1 ${
                  solid ? "text-[#6b6b6b]" : "text-white/80"
                }`}
              >
                Yapı Dekorasyon
              </span>
            </div>
          </Link>

          {/* Center-Left Primary Navigation (Nef rhythm) */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Ana Menü"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href !== "/#surec" && pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] font-semibold tracking-[0.02em] transition-colors ${
                    solid
                      ? active
                        ? "text-[#9a6d4f]"
                        : "text-[#1d1d1b] hover:text-[#9a6d4f]"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Cluster (Phone + Hamburger Drawer like Nef) */}
          <div className="flex items-center gap-5">
            <a
              href={COMPANY.phoneHref}
              className={`hidden sm:inline-flex items-center gap-2 text-[14px] font-semibold tracking-[0.02em] transition-colors ${
                solid
                  ? "text-[#1d1d1b] hover:text-[#9a6d4f]"
                  : "text-white hover:text-white/80"
              }`}
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>{COMPANY.phoneDisplay}</span>
            </a>

            <span
              className={`hidden md:inline-block text-[12px] font-medium tracking-[0.04em] ${
                solid ? "text-[#6b6b6b]" : "text-white/75"
              }`}
            >
              BURSA
            </span>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menüyü Aç"
              className={`p-2 -mr-2 transition-opacity hover:opacity-75 cursor-pointer ${
                solid ? "text-[#1d1d1b]" : "text-white"
              }`}
            >
              <div className="w-6 flex flex-col gap-[5px]">
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-full bg-current" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Menu Drawer (Nef 400px right drawer) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-[400px] bg-white text-[#1d1d1b] h-full flex flex-col justify-between p-8 sm:p-10 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-[#ededed]">
                <div className="flex items-center gap-3">
                  <img
                    src={COMPANY.logoPath}
                    alt="İSMO Logo"
                    className="w-10 h-10 rounded-[4px] object-cover"
                  />
                  <div>
                    <div className="text-[15px] font-bold tracking-[0.04em] text-[#1d1d1b]">
                      İSMO YAPI DEKORASYON
                    </div>
                    <div className="text-[11px] text-[#6b6b6b]">
                      {COMPANY.legalName}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Menüyü Kapat"
                  className="p-2 text-[#1d1d1b] hover:text-[#9a6d4f] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-8 space-y-1">
                {[
                  { label: "Ana Sayfa", href: "/" },
                  ...NAV_LINKS,
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between py-3.5 text-[18px] font-medium text-[#1d1d1b] border-b border-[#f0f0f0] hover:text-[#9a6d4f] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openModal();
                  }}
                  className="w-full py-3.5 px-5 bg-[#9a6d4f] hover:bg-[#815733] text-white text-[14px] font-semibold rounded-[4px] transition-colors cursor-pointer"
                >
                  Sizi Arayalım — Ücretsiz Keşif
                </button>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 border border-[#d9d9d9] hover:border-[#1d1d1b] text-[#1d1d1b] text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp ile İletişime Geç</span>
                </a>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#ededed] text-[13px] text-[#595959] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9a6d4f] shrink-0" />
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-[#1d1d1b] hover:text-[#9a6d4f]"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9a6d4f] shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-[#1d1d1b]"
                >
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#9a6d4f] shrink-0" />
                <span>{COMPANY.address}</span>
              </div>
              <div className="pt-2">
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-medium text-[#9a6d4f] hover:underline"
                >
                  Facebook Sayfamızı Görüntüle →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
