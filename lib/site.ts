// The public address of the site. It matches the canonical the old WordPress site already uses
// (www redirects to the bare domain), so search engines see one consistent address after the move.
export const SITE_URL = "https://openlimitsdesign.com";

export const SITE_NAME = "Open Limits Design";

// What search results and link previews (WhatsApp, Google, social) show for the domain.
export const SITE_TITLE = "Open Limits Design | Architecture, Interior Design & Construction";
export const SITE_DESCRIPTION =
  "Open Limits Design — Architecture, luxury interior design, bespoke furniture, FF&E and construction services in Qatar.";

// 1200x630 JPEG built from the Open Limits logo and a studio project render (public/og-image.jpg).
export const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Open Limits Design — Architecture, Interior Design & Construction, Qatar"
} as const;

// Pages that must never be indexed: the CMS admin, internal prototypes and API routes.
export const PRIVATE_PATHS = ["/admin", "/api/", "/prototype", "/prototype-comparison", "/calendar"];
