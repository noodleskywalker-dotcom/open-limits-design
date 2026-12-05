import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Business details as shown on /contact and /location (verified 2026-12-05). Search engines read this
// to show the studio in local results and knowledge panels; it adds no tracking and loads no scripts.
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Street 303, Zone 69, Building 254, Unit 303",
  addressLocality: "Lusail",
  addressCountry: "QA"
} as const;

export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}${SHARE_IMAGE.url}`,
      logo: `${SITE_URL}/images/legacy/open-limits-logo.png`,
      telephone: "+974 7788 9033",
      email: "info@openlimitsdesign.com",
      address: ADDRESS,
      areaServed: { "@type": "Country", name: "Qatar" },
      knowsAbout: [
        "Architecture",
        "Interior design",
        "Luxury villa design",
        "Majlis design",
        "Bespoke furniture",
        "FF&E",
        "Fit-out",
        "Construction"
      ],
      hasMap:
        "https://www.google.com/maps/search/?api=1&query=Street%20303%2C%20Zone%2069%2C%20Building%20254%2C%20Unit%20303%2C%20Lusail%2C%20Qatar"
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#business` }
    }
  ]
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output contains no user input; "<" is escaped so the payload cannot close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\u003c") }}
    />
  );
}
