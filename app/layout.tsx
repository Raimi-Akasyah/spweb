import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif, Outfit, Sora } from "next/font/google";
import { preconnect } from "react-dom";
import "./globals.css";
import "./gen-z.css";
import "./cinema-design.css";
import "./stitch.css";
import "./booking.css";
import { LanguageProvider } from "@/components/language-provider";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://senangplanners.my";

export const metadata: Metadata = {
  title: "Senang Planners - Kami datang, anda senang",
  description:
    "Dari majlis perkahwinan hingga acara korporat dan pelancaran produk, kami menyediakan pasukan profesional untuk memastikan majlis anda berjalan lancar, teratur dan penuh impak dari awal hingga akhir.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "Senang Planners - Kami datang, anda senang",
    description:
      "Dari majlis perkahwinan hingga acara korporat dan pelancaran produk, kami menyediakan pasukan profesional untuk memastikan majlis anda berjalan lancar, teratur dan penuh impak dari awal hingga akhir.",
    siteName: "Senang Planners",
    type: "website",
    images: [{
      url: "/images/senangplanners-social-preview.jpg",
      width: 1200,
      height: 630,
      alt: "Senang Planners homepage hero with its event team photo collage",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Senang Planners - Kami datang, anda senang",
    description:
      "Dari majlis perkahwinan hingga acara korporat dan pelancaran produk, kami menyediakan pasukan profesional untuk memastikan majlis anda berjalan lancar, teratur dan penuh impak dari awal hingga akhir.",
    images: ["/images/senangplanners-social-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preconnect("https://script.google.com");
  preconnect("https://script.googleusercontent.com");

  return (
    <html lang="ms">
      <body className={`${sora.variable} ${hanken.variable} ${instrumentSerif.variable} ${outfit.variable}`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
