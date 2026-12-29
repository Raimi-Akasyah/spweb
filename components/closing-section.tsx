"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { VideoCarousel, type CarouselVideo } from "@/components/video-carousel";

const feedbackVideos: CarouselVideo[] = [
  { src: "/videos/feedback-01.mp4", fallbackSrc: "/images/event-syafiq-izzaty.jpg", labelMs: "Maklum balas pelanggan 1", labelEn: "Customer feedback 1" },
  { src: "/videos/feedback-02.mp4", fallbackSrc: "/images/event-ismal-farhan.jpg", labelMs: "Maklum balas pelanggan 2", labelEn: "Customer feedback 2" },
  { src: "/videos/feedback-03.mp4", fallbackSrc: "/images/event-arisa-hakim.jpg", labelMs: "Maklum balas pelanggan 3", labelEn: "Customer feedback 3" },
  { src: "/videos/feedback-04.mp4", fallbackSrc: "/images/event-syafiq-izzaty-02.jpg", labelMs: "Maklum balas pelanggan 4", labelEn: "Customer feedback 4" },
];

export function ClosingSection({ pageHeading = false }: { pageHeading?: boolean }) {
  const { language } = useLanguage();
  const bm = language === "bm";
  const ContactHeading = pageHeading ? "h1" : "h2";
  const message = bm
    ? "Hi Senang Planners! Saya sedang merancang acara dan ingin mendapatkan sebut harga.\n\nJenis acara:\nTarikh:\nLokasi:\nAnggaran tetamu:"
    : "Hi Senang Planners! I am planning an event and would like a quotation.\n\nEvent type:\nDate:\nVenue:\nEstimated guests:";

  return (
    <section className="cta" id="hubungi">
      <div className="w">
        <div className="cg2 cta__grid">
          <div>
            <ContactHeading className="rv cta-heading">{bm ? "Mereka Dah Senang, " : "They're Sorted, "}<span className="ser">{bm ? "Anda Bila?" : "When's Yours?"}</span></ContactHeading>
            <p>{bm
              ? "Dengarkan sendiri pengalaman mereka bersama kami. Jom rancang majlis anda pula!"
              : "Hear their experience with us in their own words. Let's plan your event next!"}</p>
            <WhatsAppButton className="btn bk" variant="dark" message={message}>
              {bm ? "Bincang di WhatsApp" : "Discuss on WhatsApp"} <ArrowUpRight className="i" aria-hidden="true" />
            </WhatsAppButton>
          </div>
          <VideoCarousel videos={feedbackVideos} className="video-carousel--feedback" showSides={true} />
        </div>
      </div>
    </section>
  );
}
