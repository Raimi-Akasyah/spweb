import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { WaysSection } from "@/components/ways-section";

export const metadata: Metadata = {
  title: "Servis Pengurusan Acara | Senang Planners",
  description: "Perancang acara, koordinasi majlis, pengacara, sistem PA dan audioman untuk acara anda.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <main id="top">
        <WaysSection pageHeading />
      </main>
      <Footer />
    </div>
  );
}
