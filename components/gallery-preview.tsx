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
        <div className="section-heading-row">
          <div>
            <p className="ey">{bm ? "Portfolio Acara" : "Event Portfolio"}</p>
            <h2>{bm ? "Acara yang Pernah " : "Events We Have "}<span className="ser mk">{bm ? "Kami Kendalikan" : "Managed"}</span></h2>
          </div>
          <Link className="btn bk sm" href="/gallery">
            {bm ? "Lihat Semua" : "View All"} <ArrowUpRight className="i" aria-hidden="true" />
          </Link>
        </div>
        <VideoCarousel />
      </div>
    </section>
  );
}
