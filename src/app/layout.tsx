import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Noto_Serif_JP,
  Manrope,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { FloatingWhatsApp } from "@/components/widgets/FloatingWhatsApp";
import { LenisProvider } from "@/components/animations/LenisProvider";
import { SakuraCursor } from "@/components/animations/SakuraCursor";
import { SITE_CONFIG } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifJp = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.supriyasjapacademy.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Supriya's Japanese Academy | Learn Japanese · JLPT N5–N1",
    template: "%s | Supriya's Japanese Academy",
  },
  description:
    "Established in 2014, Supriya's Japanese Academy offers structured JLPT N5–N1 preparation, customized Japanese courses, and practical communication online and offline.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE_CONFIG.name,
    title: "Supriya's Japanese Academy | Japanese Language & JLPT Preparation",
    description:
      "Learn to read, write, and speak Japanese with structured JLPT N5–N1 preparation, practical communication, and personalized guidance.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_CONFIG.name,
    url: siteUrl,
    foundingDate: "2014",
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
    },
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phone,
    areaServed: "Mumbai, Kalyan West & Online Worldwide",
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${notoSerifJp.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-washi text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <LenisProvider>
          <SakuraCursor />
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LenisProvider>
      </body>
    </html>
  );
}
