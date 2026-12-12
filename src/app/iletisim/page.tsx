"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { BURSA_DISTRICTS, COMPANY, SERVICES } from "@/data/site";

export default function IletisimPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Osmangazi");
  const [service, setService] = useState(SERVICES[0].shortTitle);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const waMessage = encodeURIComponent(
    `Merhaba İSMO Yapı Dekorasyon,\nAd Soyad: ${name}\nTelefon: ${phone}\nİlçe: ${district}, Bursa\nHizmet: ${service}${
      message ? `\nMesaj: ${message}` : ""
    }`
  );

  return (
    <div className="pt-[82px] bg-white">
      <section className="py-16 lg:py-24 border-b border-[#ededed]">
        <div className="ismo-container">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#9a6d4f]">
            İletişim
          </p>
          <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold text-[#1d1d1b] leading-[1.15]">
            Bize Ulaşın
          </h1>
          <p className="mt-4 text-[16px] text-[#55554f] max-w-[620px]">
            Bursa genelinde tadilat, boya, alçı sıva, ışık bandı ve dış cephe
            mantolama için ücretsiz keşif ve fiyat bilgisi alabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#e6e6e6] rounded-[8px] p-7 space-y-5">
              <div className="flex items-center gap-3.5 pb-5 border-b border-[#ededed]">
                <img
                  src={COMPANY.logoPath}
                  alt="İSMO Logo"
                  className="w-14 h-14 rounded-[4px] object-cover"
                />
                <div>
                  <h2 className="text-[18px] font-bold text-[#1d1d1b]">
                    {COMPANY.name}
                  </h2>
                  <p className="text-[13px] text-[#6b6b6b]">
                    {COMPANY.legalName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#9a6d4f] mt-1 shrink-0" />
                <div>
                  <div className="text-[12px] text-[#6b6b6b]">Telefon</div>
                  <a
                    href={COMPANY.phoneHref}
                    className="text-[16px] font-semibold text-[#1d1d1b] hover:text-[#9a6d4f]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-4 h-4 text-[#9a6d4f] mt-1 shrink-0" />
                <div>
                  <div className="text-[12px] text-[#6b6b6b]">WhatsApp</div>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium text-[#2d91ee] hover:underline"
                  >
                    {COMPANY.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#9a6d4f] mt-1 shrink-0" />
                <div>
                  <div className="text-[12px] text-[#6b6b6b]">E-Posta</div>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-[14.5px] text-[#2d91ee] hover:underline break-all"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#9a6d4f] mt-1 shrink-0" />
                <div>
                  <div className="text-[12px] text-[#6b6b6b]">Konum</div>
                  <div className="text-[14.5px] text-[#1d1d1b]">
                    {COMPANY.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#9a6d4f] mt-1 shrink-0" />
                <div>
                  <div className="text-[12px] text-[#6b6b6b]">
                    Çalışma Saatleri
                  </div>
                  <div className="text-[14.5px] text-[#1d1d1b]">
                    {COMPANY.hours}
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex-1 py-3 bg-[#1d1d1b] hover:bg-[#9a6d4f] text-white text-[13.5px] font-semibold rounded-[4px] text-center transition-colors"
                >
                  Hemen Ara
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 border border-[#d9d9d9] hover:border-[#1d1d1b] text-[#1d1d1b] text-[13.5px] font-semibold rounded-[4px] text-center transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#e6e6e6] rounded-[8px] p-7 sm:p-10">
              <h2 className="text-[24px] font-bold text-[#1d1d1b]">
                Ücretsiz Keşif ve Teklif Formu
              </h2>
              <p className="mt-2 text-[14px] text-[#595959]">
                Yapılacak işin detaylarını paylaşın, size en uygun çözümle geri
                dönüş yapalım.
              </p>

              {!sent ? (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınız ve soyadınız"
                        className="w-full px-3.5 py-2.5 text-[14px] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                        Telefon Numaranız *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 text-[14px] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                        Bursa İlçesi
                      </label>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14px] border border-[#d9d9d9] rounded-[4px] bg-white outline-none focus:border-[#1d1d1b]"
                      >
                        {BURSA_DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                        Hizmet Türü
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[14px] border border-[#d9d9d9] rounded-[4px] bg-white outline-none focus:border-[#1d1d1b]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.shortTitle}>
                            {s.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-[#1d1d1b] mb-1.5">
                      Proje / Tadilat Detayları
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Yapılacak işin yaklaşık metrekaresi, oda sayısı veya cephe bilgisi..."
                      className="w-full px-3.5 py-2.5 text-[14px] border border-[#d9d9d9] rounded-[4px] outline-none focus:border-[#1d1d1b] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-[#9a6d4f] hover:bg-[#815733] text-white text-[14px] font-semibold rounded-[4px] transition-colors cursor-pointer"
                  >
                    Keşif Talebi Gönder
                  </button>
                </form>
              ) : (
                <div className="mt-8 py-6 text-center border border-[#ededed] rounded-[4px] px-6">
                  <CheckCircle2 className="w-11 h-11 text-[#1aa053] mx-auto" />
                  <h3 className="mt-3 text-[20px] font-bold text-[#1d1d1b]">
                    Talebiniz Hazırlandı
                  </h3>
                  <p className="mt-2 text-[14px] text-[#595959]">
                    Doğrudan WhatsApp hattımıza ileterek hemen yanıt
                    alabilirsiniz.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={`https://wa.me/905365465554?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-[#9a6d4f] hover:bg-[#815733] text-white text-[14px] font-semibold rounded-[4px]"
                    >
                      WhatsApp ile Gönder
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="px-6 py-3 border border-[#d9d9d9] text-[#1d1d1b] text-[14px] font-medium rounded-[4px] cursor-pointer"
                    >
                      Yeni Form
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
