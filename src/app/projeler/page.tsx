import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Uygulamalarımız | İSMO Yapı Dekorasyon Bursa",
  description:
    "Bursa genelinde gerçekleştirdiğimiz asma tavan, gizli ışık bandı, alçı sıva, saten boya, tadilat ve dış cephe mantolama uygulamaları.",
};

export default function ProjelerPage() {
  return (
    <Suspense fallback={<div className="pt-[82px] min-h-screen bg-white" />}>
      <ProjectsClient />
    </Suspense>
  );
}
