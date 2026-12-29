import { ClosingSection } from "@/components/closing-section";
import { Footer } from "@/components/footer";
import { DateSection, Hero } from "@/components/hero";
import { GalleryPreview } from "@/components/gallery-preview";
import { SiteHeader } from "@/components/site-header";
import { WaysSection } from "@/components/ways-section";

export default function Home() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Senang Planners",
    url: "https://senangplanners.my/",
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Senang Planners",
    url: "https://senangplanners.my/",
    logo: "https://senangplanners.my/images/senangplanner-logo.png",
    telephone: "+60148237646",
    areaServed: ["Kuala Lumpur", "Selangor", "Negeri Sembilan", "Malaysia"],
    sameAs: [
      "https://www.instagram.com/senangplanners.my",
      "https://www.tiktok.com/@senangplanners.my",
      "https://linktr.ee/Senangplanners.my",
    ],
  };

  return (
    <div className="stitch-site stitch-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(website).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
        }}
      />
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
