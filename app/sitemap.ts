import type { MetadataRoute } from "next";
import { getFurnitureItems, getProjects } from "@/lib/cms/queries";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

const STATIC_PAGES = [
  "/",
  "/services",
  "/projects",
  "/furniture",
  "/about",
  "/team",
  "/materials",
  "/location",
  "/contact",
  "/book-meeting-with-ceo",
  "/privacy"
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, furniture] = await Promise.all([
    getProjects().catch(() => []),
    getFurnitureItems().catch(() => [])
  ]);

  return [
    ...STATIC_PAGES.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` })),
    ...projects
      .filter((p) => p.slug)
      .map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, lastModified: p.updated_at })),
    ...furniture
      .filter((f) => f.slug)
      .map((f) => ({ url: `${SITE_URL}/furniture/${f.slug}`, lastModified: f.updated_at }))
  ];
}
