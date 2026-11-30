import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppSticky } from "@/components/WhatsAppSticky";
import { JsonLd } from "@/components/JsonLd";
import { Splash } from "@/components/Splash";
import { ScrollMotion } from "@/components/ScrollMotion";
import { catalog } from "@/lib/catalog";
import { localBusinessJsonLd, seoPhrases, siteUrl } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL once the real domain exists.
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Shoki Store | Gift hampers, snacks & imported products in Rohtak",
    template: "%s | The Shoki Store, Rohtak",
  },
  description:
    "Gift hampers, snacks, chocolates, confectionery and imported products in Rohtak, Haryana. Visit The Shoki Store at Sonipat Stand Chowk or enquire on WhatsApp.",
  keywords: seoPhrases,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "The Shoki Store",
    images: ["/images/hampers/shaan-o-shaukhat.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f0e0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Splash />
        <ScrollMotion />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-claret focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to content
        </a>
        <Header catalog={catalog} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppSticky />
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
