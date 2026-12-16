import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ismo-yapi-dekorasyon-indol.vercel.app"),
  title: "İSMO Yapı Dekorasyon | Bursa Tadilat, Saten Boya, Alçı Sıva ve Mantolama",
  description:
    "İSMO Yapı Dekorasyon (İSMO İnşaat — İsmail Acar). Bursa genelinde her türlü tadilat işleri, saten boya, alçı sıva, dış cephe mantolama ısı yalıtım ve gizli LED ışık bandı uygulamaları.",
  icons: {
    icon: "/images/fb/logo.jpg",
    apple: "/images/fb/logo.jpg",
  },
  openGraph: {
    title: "İSMO Yapı Dekorasyon | Bursa Mimarlık & İnşaat",
    description:
      "Anahtar teslim tadilat, saten boya, alçı sıva, dış cephe mantolama ve ışık bandı uygulamaları — Bursa.",
    images: ["/images/fb/logo.jpg"],
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={poppins.variable}>
      <body className="antialiased bg-white text-[#1d1d1b]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
