import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { COMPANY } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#1d1d1b] text-white pt-[76px] pb-[44px]">
      <div className="ismo-container flex flex-col items-center text-center">
        {/* Centered Brand Logo (Exact Facebook Profile Logo) */}
        <Link
          href="/"
          className="flex flex-col items-center group"
          aria-label="İSMO Yapı Dekorasyon"
        >
          <img
            src={COMPANY.logoPath}
            alt="İSMO İnşaat — İsmail Acar Logo"
            className="w-[74px] h-[74px] object-cover rounded-[6px] ring-1 ring-white/15 mb-3.5"
          />
          <span className="text-[15px] font-semibold tracking-[0.14em] text-white uppercase">
            İSMO Yapı Dekorasyon
          </span>
        </Link>

        {/* Horizontal Nav Row (Nef footer style) */}
        <nav
          className="mt-9 flex flex-wrap items-center justify-center gap-x-9 gap-y-3"
          aria-label="Alt Menü"
        >
          <Link
            href="/hakkimizda"
            className="text-[15px] font-normal text-white hover:text-[#b59a88] transition-colors"
          >
            Biz Kimiz
          </Link>
          <Link
            href="/hizmetler"
            className="text-[15px] font-normal text-white hover:text-[#b59a88] transition-colors"
          >
            Hizmetlerimiz
          </Link>
          <Link
            href="/projeler"
            className="text-[15px] font-normal text-white hover:text-[#b59a88] transition-colors"
          >
            Uygulamalar
          </Link>
          <Link
            href="/iletisim"
            className="text-[15px] font-normal text-white hover:text-[#b59a88] transition-colors"
          >
            İletişim
          </Link>
        </nav>

        {/* Outlined Phone Button (Nef 153x52 outlined CTA) */}
        <a
          href={COMPANY.phoneHref}
          className="mt-9 inline-flex items-center justify-center gap-2.5 px-7 h-[52px] border-2 border-white/12 hover:border-[#b59a88] rounded-[4px] text-[15px] font-semibold text-white transition-colors"
        >
          <Phone className="w-4 h-4" strokeWidth={2} />
          <span>{COMPANY.phoneDisplay}</span>
        </a>

        {/* Contact & Social Email Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] text-[#9b9b96]">
          <a
            href={`mailto:${COMPANY.email}`}
            className="hover:text-white transition-colors"
          >
            {COMPANY.email}
          </a>
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            WhatsApp: {COMPANY.whatsappDisplay}
          </a>
          <a
            href={COMPANY.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Facebook Sayfası
          </a>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-10 pt-6 border-t border-white/10 w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] text-[#8a8a85]">
          <span>{COMPANY.address}</span>
          <span className="opacity-40">|</span>
          <span>{COMPANY.legalName}</span>
          <span className="opacity-40">|</span>
          <span>{COMPANY.hours}</span>
          <span className="opacity-40">|</span>
          <span>© 2026 {COMPANY.name}</span>
        </div>
      </div>
    </footer>
  );
}
