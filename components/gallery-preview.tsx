"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { VideoCarousel } from "@/components/video-carousel";

export function GalleryPreview() {
  const { language } = useLanguage();
  const bm = language === "bm";

  return (
    <section className="portfolio-preview" id="portfolio">
      <div className="w">
        <div className="portfolio-preview__layout">
          <div className="portfolio-preview__copy">
            <h2>{bm ? "Sorotan Momen Majlis Kami" : "Highlights of Our Celebrations"}</h2>
            <Link className="btn bk sm" href="/gallery">
              {bm ? "Lihat Semua" : "View All"} <ArrowUpRight className="i" aria-hidden="true" />
            </Link>
          </div>
          <VideoCarousel className="video-carousel--portfolio" />
        </div>
      </div>
    </section>
  );
}
