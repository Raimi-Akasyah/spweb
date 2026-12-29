import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { PackagesSection } from "@/components/packages-section";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Pakej Perkahwinan | Senang Planners",
  description: "Pakej untuk majlis nikah dan sanding pada hari yang sama. Hubungi kami untuk butiran harga dan servis.",
  alternates: { canonical: "/packages/" },
};

export default function PackagesPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <main id="top">
        <PackagesSection />
      </main>
      <Footer />
    </div>
  );
}
