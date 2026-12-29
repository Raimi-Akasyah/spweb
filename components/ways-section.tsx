"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { useLanguage } from "@/components/language-provider";

export function WaysSection({ pageHeading = false }: { pageHeading?: boolean }) {
  const { language } = useLanguage();
  const bm = language === "bm";
  const ServiceHeading = pageHeading ? "h1" : "h2";
  const pageCards = bm
    ? [
        { className: "h2", label: "Tentang Kami", title: "Di Sebalik Senang Planners", description: "Kenali siapa kami, aspirasi kami dan pasukan profesional yang komited dalam merealisasikan setiap majlis anda.", link: "/vibe-check", action: "Kenali Kami" },
        { className: "h3", label: "Pengalaman Kami", title: "Portfolio Majlis", description: "Terokai pelbagai majlis dan acara yang telah kami jayakan dengan penuh dedikasi dan profesionalisme.", link: "/gallery", action: "Lihat Portfolio" },
        { className: "h1", label: "Pakej Eksklusif", title: "Senang Wedding Package", description: "Satu pakej, pelbagai perkhidmatan. Nikmati pengurusan majlis perkahwinan yang lengkap dan profesional dalam satu pakej istimewa. Menangi Cabutan Bertuah Pakej Percutian!", link: "/packages", action: "Lihat Pakej" },
      ]
    : [
        { className: "h2", label: "About Us", title: "Behind Senang Planners", description: "Get to know who we are, our aspirations and the professional team committed to bringing every event of yours to life.", link: "/vibe-check", action: "Meet the Team" },
        { className: "h3", label: "Our Experience", title: "Event Portfolio", description: "Explore the many weddings and events we have delivered with dedication and professionalism.", link: "/gallery", action: "View Portfolio" },
        { className: "h1", label: "Exclusive Package", title: "Senang Wedding Package", description: "One package, many services. Enjoy complete, professional wedding management in one special package. Win a Holiday Package Lucky Draw!", link: "/packages", action: "View Package" },
      ];
  const serviceLabels = bm
    ? ["Perancang Acara", "Koordinasi", "Pengacara", "Audio"]
    : ["Event Planning", "Coordination", "Emcee", "Audio"];

  return (
    <>
      <section className="svc" id="servis">
        <div className="w">
          <ServiceHeading className="rv service-section-heading">{bm ? "Servis " : "Our "}<span className="ser">{bm ? "Kami" : "Services"}</span></ServiceHeading>
          <div className="stk">
            {services.map((service, index) => {
              return (
              <article
                className={`sc service-card--${index}`}
                style={{ top: `calc(132px + ${index * 14}px)`, zIndex: index + 1 }}
                key={service.number}
              >
                <span className="tab">{service.number} · {serviceLabels[index]}</span>
                <div>
                  <h3>{bm ? service.title : service.titleEn}</h3>
                  <p>{bm ? service.description : service.descriptionEn}</p>
                  <WhatsAppButton
                    className="btn bk"
                    variant="dark"
                    message={bm ? service.message : service.messageEn}
                  >
                    {bm ? "Tanya Perkhidmatan Ini" : "Ask About This Service"} <ArrowUpRight className="i" aria-hidden="true" />
                  </WhatsAppButton>
                </div>
                <div className="service-stamp" aria-hidden="true">
                    <span>Senang Planners · {service.number}</span>
                    <strong>{service.number}</strong>
                    <span>{serviceLabels[index]}</span>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="ways-explore">
        <div className="w">
          <h2 className="rv">{bm ? "Kenali " : "Meet "}<span className="ser mk">{bm ? "Senang Planners" : "Senang Planners"}</span></h2>
          <div className="hub">
            {pageCards.map((card) => (
              <article className={`hc ${card.className}`} key={card.link}>
                <div>
                  <span className="ey">{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
                <Link className="btn bk sm" href={card.link}>
                  {card.action} <ArrowUpRight className="i" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
