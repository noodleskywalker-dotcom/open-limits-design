import type { Metadata } from "next";
import Link from "next/link";
import AIAssistant from "@/components/ai/AIAssistant";
import SiteHeader from "@/components/layout/SiteHeader";
import AttributionCapture from "@/components/crm/AttributionCapture";
import StructuredData from "@/components/seo/StructuredData";
import { LEGACY_LOGO_URL } from "@/lib/cms/legacy-images";
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: SHARE_IMAGE.url, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height, alt: SHARE_IMAGE.alt, type: "image/jpeg" }]
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE.url]
  },
  icons: {
    icon: LEGACY_LOGO_URL,
    apple: LEGACY_LOGO_URL
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StructuredData />
        <AttributionCapture />
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div>
            <p className="brand">
              OPEN LIMITS <span>DESIGN</span>
            </p>
            <p className="meta">Luxury architecture · Interior design · Bespoke furniture</p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/projects">Projects</Link>
            <Link href="/furniture">Furniture</Link>
            <Link href="/location">LOCATION</Link>
            <Link href="/book-meeting-with-ceo">Book a Meeting</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </footer>
        <AIAssistant />
      </body>
    </html>
  );
}
