"use client";

import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { publicAssetPath } from "@/lib/public-asset";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { useLanguage } from "@/components/language-provider";

export function Footer() {
  const { language } = useLanguage();
  const bm = language === "bm";

  return (
    <footer className="ftr" data-nosnippet>
      <div className="w">
        <h2 style={{ margin: "0 auto 56px", maxWidth: "none" }}>
          {bm ? "Nak senang " : "Let’s make "}<span className="ser mk">{bm ? "hubungi kami" : "it happen."}</span>
        </h2>
        <div className="ct">
          <div>WhatsApp
            <b><WhatsAppButton variant="text" message={bm
              ? "Hi Senang Planners! Saya ingin berbincang tentang acara saya."
              : "Hi Senang Planners! I would like to discuss my event."}>{site.whatsappDisplay} · {bm ? "Chat" : "Message"}</WhatsAppButton></b>
          </div>
          <div>Instagram
            <b><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@senangplanners.my</a></b>
          </div>
          <div>TikTok
            <b><a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer">@senangplanners.my</a></b>
          </div>
          <div>{bm ? "Pautan lanjut" : "More links"}
            <b><a href={site.linktreeUrl} target="_blank" rel="noopener noreferrer">Senang Planners · Linktree</a></b>
          </div>
        </div>
        <div className="wm">
          <Image src={publicAssetPath("/images/senangplanner-logo.png")} alt="Logo Senang Planners" width={372} height={219} unoptimized />
        </div>
        <div className="cp">
          {bm ? site.descriptorMs : site.descriptorEn} · {site.region} · © {new Date().getFullYear()} Senang Planners. {bm ? "Hak cipta terpelihara." : "All rights reserved."}{" "}
          <Link href="/#top" style={{ textDecoration: "underline" }}>{bm ? "Kembali ke atas" : "Back to top"}</Link>
        </div>
      </div>
    </footer>
  );
}
