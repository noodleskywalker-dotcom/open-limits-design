// The public address of the site. It matches the canonical the old WordPress site already uses
// (www redirects to the bare domain), so search engines see one consistent address after the move.
export const SITE_URL = "https://openlimitsdesign.com";

export const SITE_NAME = "Open Limits Design";

// Pages that must never be indexed: the CMS admin, internal prototypes and API routes.
export const PRIVATE_PATHS = ["/admin", "/api/", "/prototype", "/prototype-comparison", "/calendar"];
