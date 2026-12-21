// Check the rendered output independently of source discovery. A discrepancy
// blocks deployment even if the source scanner missed a new routing convention.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(`.next/${path}`, "utf8");
const app = (path) => read("server/app/" + path);
const origin = "https://aeriumhq.com";
const { redirects } = JSON.parse(read("routes-manifest.json"));
const { routes } = JSON.parse(read("prerender-manifest.json"));
const isRedirect = (path) => redirects.some(({ regex }) => new RegExp(regex).test(path));
const robots = app("robots.txt.body");
for (const line of ["User-Agent: *", "Allow: /", "Disallow: /api/", "Disallow: /research/api/", `Sitemap: ${origin}/sitemap.xml`]) {
  assert.ok(robots.split("\n").includes(line), `Missing robots rule: ${line}`);
}

const xml = app("sitemap.xml.body");
const listed = new Set();
for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const { pathname } = new URL(loc);
  assert.equal(loc, origin + pathname, `Invalid canonical URL: ${loc}`);
  assert.ok(!listed.has(pathname), `Duplicate sitemap entry: ${loc}`);
  assert.ok(!isRedirect(pathname), `Redirect in sitemap: ${loc}`);
  assert.doesNotMatch(pathname, /^\/(?:research\/)?api(?:\/|$)/);
  listed.add(pathname);
}
for (const [, date] of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
  assert.equal(new Date(date).toISOString().slice(0, 10), date);
  assert.ok(date <= new Date().toISOString().slice(0, 10), `Future modification date: ${date}`);
}
assert.ok(listed.has("/") && listed.has("/research"), "Missing homepage or research index");

// Railway validates both feeds against the public Markdown during its own build.
const local = new Set([...listed].filter((path) => !/^\/research(?:\/[\w-]+)?$/.test(path)));
const links = new Map();
for (const path of Object.keys(routes)) {
  const file = path === "/" ? "index" : path.slice(1);
  if (path.startsWith("/_") || isRedirect(path) || !existsSync(`.next/server/app/${file}.html`)) continue;
  const html = app(file + ".html");
  const { status = 200, headers } = JSON.parse(app(file + ".meta"));
  if (status !== 200 || /noindex/i.test(headers?.["x-robots-tag"] ?? "") ||
      /<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, `Missing canonical: ${path}`);
  assert.equal(new URL(canonical).href, origin + path, `Wrong canonical: ${path}`);
  assert.ok(local.delete(path), `Public page missing from sitemap: ${path}`);
  links.set(path, [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"?#]*)/g)].map(([, href]) => href));
}
assert.deepEqual([...local], [], "Sitemap includes missing, private, or unverified pages");
const reachable = new Set(["/"]);
for (const path of reachable) {
  for (const destination of links.get(path) ?? []) reachable.add(destination);
}
for (const path of [...links.keys(), "/research"]) {
  assert.ok(reachable.has(path), `Add an internal link to ${path}`);
}
console.log(`Checked ${listed.size} URLs and the paths from the homepage to all ${links.size} marketing pages.`);
