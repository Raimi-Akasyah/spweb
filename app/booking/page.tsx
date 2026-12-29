import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking-wizard";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Tempah Majlis | Senang Planners",
  description: "Pilih tarikh dan hantar butiran majlis melalui borang tempahan Senang Planners.",
  alternates: { canonical: "/booking/" },
};

export default function BookingPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <BookingWizard />
    </div>
  );
}
