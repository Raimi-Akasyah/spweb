import { ClosingSection } from "@/components/closing-section";
import { Footer } from "@/components/footer";
import { DateSection, Hero } from "@/components/hero";
import { GalleryPreview } from "@/components/gallery-preview";
import { SiteHeader } from "@/components/site-header";
import { WaysSection } from "@/components/ways-section";

export default function Home() {
  return (
    <div className="stitch-site stitch-home">
      <SiteHeader />
      <main id="top">
        <Hero />
        <WaysSection />
        <DateSection />
        <GalleryPreview />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
