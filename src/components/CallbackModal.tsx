"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { BURSA_DISTRICTS, COMPANY, SERVICES } from "@/data/site";
import { useCallbackModal } from "./CallbackContext";

export function CallbackModal() {
  const { isOpen, defaultService, closeModal } = useCallbackModal();
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Osmangazi");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(defaultService || SERVICES[0].shortTitle);
  }, [defaultService, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Merhaba İSMO Yapı Dekorasyon,\nAd Soyad: ${firstName} ${lastName}\nTelefon: +90 ${phone}\nBölge: ${district}, Bursa\nHizmet: ${service}${
      note ? `\nNot: ${note}` : ""
    }\nKeşif ve fiyat bilgisi için dönüş bekliyorum.`
  );

  const resetAndClose = () => {
    setSubmitted(false);
    setPhone("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setNote("");
    closeModal();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4 overflow-y-auto"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
    >
      <div
        className="relative w-full max-w-[520px] bg-white rounded-[4px] p-6 sm:p-8 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Kapat"
          className="absolute top-5 right-5 text-[#6b6b6b] hover:text-[#1d1d1b] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <h2
              id="callback-modal-title"
              className="text-[24px] font-bold text-[#1d1d1b] leading-tight"
            >
              Sizi Arayalım
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#595959]">
              Bursa genelinde ücretsiz keşif ve fiyat bilgisi için bilgilerinizi
              bırakın, en kısa sürede dönüş yapalım.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div>
                <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                  Telefon Numaranız *
                </label>
                <div className="flex border border-[#d9d9d9] rounded-[4px] focus-within:border-[#1d1d1b] transition-colors">
                  <span className="px-3.5 py-2.5 text-[14px] font-medium text-[#434342] bg-[#f7f7f7] border-r border-[#e6e6e6] select-none">
                    +90
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="536 000 00 00"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] outline-none bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                  İlçe (Bursa)
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] bg-white outline-none focus:border-[#1d1d1b]"
                >
                  {BURSA_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                    Adınız *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Adınızı girin"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                    Soyadınız *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Soyadınızı girin"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                  Hizmet Tercihiniz
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] bg-white outline-none focus:border-[#1d1d1b]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.shortTitle}>
                      {s.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                  E-Posta (İsteğe Bağlı)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-posta adresiniz"
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                  Kısa Açıklama (İsteğe Bağlı)
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Örn. 3+1 daire saten boya ve salon ışık bandı..."
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#1d1d1b] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b] resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-[#595959] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-[#9a6d4f]"
                />
                <span>
                  Paylaştığım iletişim bilgilerinin keşif ve teklif amacıyla{" "}
                  <strong>İSMO Yapı Dekorasyon</strong> tarafından
                  kullanılmasını onaylıyorum.
                </span>
              </label>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white text-[14px] font-semibold rounded-[4px] transition-colors cursor-pointer"
              >
                Talebi Gönder
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2
              className="w-12 h-12 text-[#1aa053] mx-auto"
              strokeWidth={1.6}
            />
            <h3 className="mt-4 text-[22px] font-bold text-[#1d1d1b]">
              Talebiniz Hazırlandı
            </h3>
            <p className="mt-2 text-[14px] text-[#595959] leading-relaxed">
              Teşekkür ederiz, {firstName}. Daha hızlı geri dönüş almak için
              hazırladığınız keşif talebini doğrudan WhatsApp hattımıza
              iletebilir veya bizi hemen arayabilirsiniz.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={`https://wa.me/905365465554?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-[#9a6d4f] hover:bg-[#815733] text-white text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ile Hemen Gönder</span>
              </a>
              <a
                href={COMPANY.phoneHref}
                className="w-full py-3.5 px-5 border border-[#d9d9d9] hover:border-[#1d1d1b] text-[#1d1d1b] text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="text-[13px] text-[#6b6b6b] hover:text-[#1d1d1b] pt-2 cursor-pointer"
              >
                Pencereyi Kapat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
