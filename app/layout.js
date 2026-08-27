import "./globals.css";
import { Source_Serif_4, Archivo } from "next/font/google";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { Track } from "./components/Track";

const serif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Archivo({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const SITE = "https://diaspora-chuchote.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "La Diaspora Chuchote - Le média qui vous parle et parle de vous",
    template: "%s - La Diaspora Chuchote",
  },
  keywords: ["diaspora africaine", "afrodescendants", "Caraïbes", "Afrique", "actualité", "information"],
  description:
    "Information indépendante sur les diasporas africaines et afrodescendantes, des Caraïbes aux Amériques et à l'Europe, et sur le continent : société, économie, emploi, politique, culture, sport, innovation.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "La Diaspora Chuchote",
    title: "La Diaspora Chuchote",
    description: "Le média qui vous parle et parle de vous.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <BackToTop />
        <Suspense fallback={null}>
          <Track />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
