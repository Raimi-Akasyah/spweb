import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { GallerySection } from "@/components/gallery-section";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Portfolio Majlis | Senang Planners",
  description: "Lihat foto majlis sebenar dan skop perkhidmatan yang dikendalikan oleh pasukan Senang Planners.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <main id="top">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
