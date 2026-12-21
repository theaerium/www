import type { MetadataRoute } from "next";
import { getArticles, getListedRoles, articlePath, rolePath } from "@/utils/content";
import { researchOrigin } from "@/lib/research";

// Use the public canonical routes only. Exclude redirects, booking shortcuts,
// disabled routes, private roles, and non-public research.
const pages = [
  "/",
  "/about",
  "/accelerate",
  "/book-a-demo",
  "/careers",
  "/company",
  "/company/careers",
  "/faq",
  "/media-events",
  "/platform",
  "/privacy-policy",
  "/roi-calculator",
  "/security/data-protection",
  "/solutions/distribution",
  "/solutions/equipment-manufacturing",
  "/solutions/metal-fabrication",
  "/solutions/specialty-chemicals",
  "/research",
];

export const revalidate = 300;

async function researchPaths(): Promise<string[]> {
  const response = await fetch(`${researchOrigin}/zone/research/manifest.json`, {
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 300 },
  });
  if (!response.ok) throw new Error(`Research manifest: ${response.status}`);
  const slugs: unknown = await response.json();
  if (
    !Array.isArray(slugs) ||
    !slugs.every((slug) => typeof slug === "string" && /^[\w-]+$/.test(slug))
  ) {
    throw new Error("Invalid research manifest");
  }
  return slugs.map((slug) => `/research/${slug}`);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...pages,
    ...getArticles().map(({ slug }) => articlePath(slug)),
    ...getListedRoles().map(({ slug }) => rolePath(slug)),
    // Keep marketing deploys and the sitemap available during Railway outages.
    ...(await researchPaths().catch((error) => {
      console.error("Could not load public research slugs", error);
      return [];
    })),
  ];
  return paths.map((path) => ({ url: `https://aeriumhq.com${path}` }));
}
