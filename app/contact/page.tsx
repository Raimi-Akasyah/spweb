import type { Metadata } from "next";
import { ClosingSection } from "@/components/closing-section";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Hubungi Senang Planners | Sebut Harga Acara",
  description: "Hubungi Senang Planners melalui WhatsApp untuk berbincang tentang acara dan mendapatkan sebut harga.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <main id="top">
        <ClosingSection pageHeading />
      </main>
      <Footer />
    </div>
  );
}
