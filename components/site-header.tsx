"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { publicAssetPath } from "@/lib/public-asset";
import { useLanguage } from "@/components/language-provider";

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();

  const navigationLinks = language === "bm"
    ? [
        { label: "Utama", href: "/#top" },
        { label: "Servis Kami", href: "/services" },
        { label: "Portfolio Kami", href: "/gallery" },
        { label: "Tentang Kami", href: "/vibe-check" },
        { label: "Semak Tarikh", href: "/#tarikh" },
        { label: "Hubungi Kami", href: "/contact" },
      ]
    : [
        { label: "Home", href: "/#top" },
        { label: "Our Services", href: "/services" },
        { label: "Our Portfolio", href: "/gallery" },
        { label: "About Us", href: "/vibe-check" },
        { label: "Check Availability", href: "/#tarikh" },
        { label: "Contact Us", href: "/contact" },
      ];

  return (
    <nav className="nav" aria-label={language === "bm" ? "Navigasi utama" : "Main navigation"}>
      <Link className="logo" href="/#top" aria-label="Senang Planners — halaman utama">
        <Image src={publicAssetPath("/images/senangplanner-logo.png")} alt="Senang Planners — Kami Datang, Anda Senang." width={372} height={219} unoptimized />
      </Link>
      <div className="nav-links">
        {navigationLinks.map(({ label, href }) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </div>
      <Link className="nav-book" href="/booking">
        {language === "bm" ? "Tempah Tarikh" : "Book Your Date"} <ArrowUpRight className="i" aria-hidden="true" />
      </Link>
      <div className="language-switch" aria-label="Language">
        <button type="button" className={language === "bm" ? "on" : ""} onClick={() => setLanguage("bm")} aria-pressed={language === "bm"}>BM</button>
        <button type="button" className={language === "en" ? "on" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
      </div>
    </nav>
  );
}
