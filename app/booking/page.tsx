import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking-wizard";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Tempah Event Pass · Senang Planners",
  description: "Pilih tarikh dan lengkapkan tempahan majlis Senang Planners dalam lima langkah.",
};

export default function BookingPage() {
  return (
    <div className="stitch-site stitch-subpage">
      <SiteHeader />
      <BookingWizard />
    </div>
  );
}
