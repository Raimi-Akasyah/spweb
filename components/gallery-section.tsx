"use client";

import { useLanguage } from "@/components/language-provider";
import { VideoCarousel } from "@/components/video-carousel";

export function GallerySection() {
  const { language } = useLanguage();
  const bm = language === "bm";

  return (
    <>
      <header className="ph">
        <div className="w">
          <h1>{bm ? "Sorotan Momen Majlis Kami" : "Highlights of Our Celebrations"}</h1>
          <p className="sub">{bm
            ? "Lihat acara sebenar yang pernah dikendalikan oleh pasukan Senang Planners."
            : "Explore real events handled by the Senang Planners team."}</p>
        </div>
      </header>
      <section className="gallery-section" id="portfolio">
        <div className="w">
          <VideoCarousel className="video-carousel--portfolio" />
        </div>
      </section>
    </>
  );
}
