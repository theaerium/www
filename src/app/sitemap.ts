import type { MetadataRoute } from "next";
import pages from "@/generated/sitemap-pages.json";
import { researchOrigin } from "@/lib/research";

export const revalidate = 300;
const site = "https://aeriumhq.com";

function isReport(item: unknown): item is { slug: string; lastModified: string } {
  if (!item || typeof item !== "object" || !("slug" in item) || !("lastModified" in item)) return false;
  const { slug, lastModified } = item;
  return typeof slug === "string" && /^[\w-]+$/.test(slug)
    && typeof lastModified === "string" && /^\d{4}-\d{2}-\d{2}$/.test(lastModified)
    && Number.isFinite(Date.parse(lastModified)) && new Date(lastModified).toISOString().slice(0, 10) === lastModified;
}

async function researchPages(): Promise<MetadataRoute.Sitemap> {
  const response = await fetch(`${researchOrigin}/zone/research/sitemap.json`, {
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 300 },
  });
  if (!response.ok) throw new Error(`Research sitemap feed: ${response.status}`);
  const reports: unknown = await response.json();
  if (!Array.isArray(reports) || !reports.every(isReport) ||
      new Set(reports.map(({ slug }) => slug)).size !== reports.length) {
    throw new Error("Invalid research sitemap feed");
  }
  const latest = reports.map(({ lastModified }) => lastModified).sort().at(-1);
  return [
    { url: `${site}/research`, lastModified: latest },
    ...reports.map(({ slug, lastModified }) => ({ url: `${site}/research/${slug}`, lastModified })),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Throw on regeneration failure so Next retains the last complete sitemap.
  const local: { path: string; lastModified?: string }[] = pages;
  return [
    ...local.map(({ path, lastModified }) => ({ url: site + path, lastModified })),
    ...(await researchPages()),
  ];
}
