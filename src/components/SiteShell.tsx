"use client";

import React, { useEffect, useState } from "react";
import { Phone, ChevronUp } from "lucide-react";
import { CallbackProvider, useCallbackModal } from "./CallbackContext";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CallbackModal } from "./CallbackModal";

function StickyChrome() {
  const { openModal } = useCallbackModal();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Exact Nef Sticky Right-Edge Vertical Tab: SİZİ ARAYALIM */}
      <button
        type="button"
        onClick={() => openModal()}
        aria-label="Sizi Arayalım"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 w-[42px] h-[176px] bg-[#9a6d4f] hover:bg-[#815733] text-white rounded-l-[4px] flex flex-col items-center justify-center gap-2.5 shadow-[0_4px_18px_rgba(0,0,0,0.18)] transition-colors cursor-pointer"
      >
        <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
        <span
          className="text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          SİZİ ARAYALIM
        </span>
      </button>

      {/* Back-to-Top Floating White Circle (Nef bottom-right button) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Yukarı Çık"
        className={`fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-white text-[#1d1d1b] border border-[#e6e6e6] shadow-[0_4px_14px_rgba(0,0,0,0.12)] flex items-center justify-center hover:border-[#1d1d1b] transition-all duration-300 cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ChevronUp className="w-5 h-5" strokeWidth={1.8} />
      </button>
    </>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <CallbackProvider>
      <SiteHeader />
      <main className="min-h-screen">{children}</main>
      <SiteFooter />
      <StickyChrome />
      <CallbackModal />
    </CallbackProvider>
  );
}
