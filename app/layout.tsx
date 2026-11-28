import type { Metadata } from "next";
import Link from "next/link";
import AIAssistant from "@/components/ai/AIAssistant";
import SiteHeader from "@/components/layout/SiteHeader";
import AttributionCapture from "@/components/crm/AttributionCapture";
import { LEGACY_LOGO_URL } from "@/lib/cms/legacy-images";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Open Limits Design — Luxury Architecture, Interiors & Furniture",
  description:
    "Luxury architecture, interior design, and bespoke furniture studio. Book a meeting with our CEO.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Open Limits Design — Luxury Architecture, Interiors & Furniture",
    description: "Luxury architecture, interior design, and bespoke furniture studio in Qatar.",
    images: [{ url: LEGACY_LOGO_URL, alt: SITE_NAME }]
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
