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
          <div className="pill">{bm ? "Senang Planners · Portfolio Acara" : "Senang Planners · Event Portfolio"}</div>
          <h1>{bm ? "Acara yang Pernah " : "Events We Have "}<span className="ser mk">{bm ? "Kami Kendalikan" : "Managed"}</span></h1>
          <p className="sub">{bm
            ? "Lihat acara sebenar yang pernah dikendalikan oleh pasukan Senang Planners."
            : "Explore real events handled by the Senang Planners team."}</p>
        </div>
      </header>
      <section className="gallery-section" id="portfolio">
        <div className="w">
          <VideoCarousel />
        </div>
      </section>
    </>
  );
}
