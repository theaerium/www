import assert from "node:assert/strict";
import test from "node:test";
import { getRoles, getArticles } from "../src/utils/content.ts";

// Start both real apps first. Override TEST_SITE to check a deployment.
const site = process.env.TEST_SITE || "http://localhost:3000";
const canonical = "https://aeriumhq.com";
const retired = [
  "/solutions/equipment-manufacturing", "/solutions/metal-fabrication",
  "/solutions/specialty-chemicals", "/solutions/distribution", "/roi-calculator",
  "/anti-money-laundering", "/photo-guidelines", "/terms-of-service",
  "/condition-eligibility", "/condition-and-eligibility-guidelines",
];
const moved = new Map([["/platform", "platform"], ["/security/data-protection", "security"]]);
async function read(path) {
  const response = await fetch(site + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i, path);
  return response.text();
}

test("legacy company links go straight to their replacements with query strings intact", async () => {
  for (const [from, to] of [["/company", "/about"], ["/company/careers", "/careers"]]) {
    const response = await fetch(site + from + "?ref=old", { redirect: "manual" });
    assert.equal(response.status, 308, from);
    assert.equal(new URL(response.headers.get("location"), site).href, site + to + "?ref=old");
  }
  const careers = await read("/careers");
  for (const role of getRoles().filter((role) => role.private)) {
    const path = "/careers/" + role.slug;
    assert.ok(!careers.includes(`href="${path}"`));
    assert.match(await read(path), /<meta name="robots" content="[^"]*noindex/i);
  }
});

test("retired pages return 404 and moved sections preserve the query and fragment", async () => {
  for (const path of retired) {
    const response = await fetch(site + path, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    await response.body?.cancel();
  }
  const home = await read("/");
  for (const [path, section] of moved) {
    const response = await fetch(site + path + "?ref=old", { redirect: "manual" });
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.headers.get("location"), site).href, site + "/?ref=old#" + section);
    assert.ok(home.includes(`id="${section}"`));
  }
});

test("crawler files list only live, indexable pages and current public reports", async () => {
  const robots = await read("/robots.txt");
  assert.match(robots, /User-Agent: \*\s+Allow: \//i);
  for (const dir of ["/api/", "/research/api/"]) assert.ok(robots.includes("Disallow: " + dir));
  assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
  const xml = await read("/sitemap.xml");
  assert.doesNotMatch(xml, /<priority>|<changefreq>/);
  const entries = new Map();
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const date = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (date) {
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
      assert.ok(date <= new Date().toISOString().slice(0, 10));
    }
    const path = new URL(url).pathname;
    assert.equal(url, canonical + path);
    assert.ok(!entries.has(path), path);
    assert.doesNotMatch(path, /^\/(?:company|(?:research\/)?api)(?:\/|$)/);
    entries.set(path, date);
  }
  assert.ok(entries.has("/") && entries.has("/research"));
  for (const { slug, private: hidden } of getRoles()) {
    assert.equal(entries.has("/careers/" + slug), !hidden);
  }
  for (const { slug } of getArticles()) assert.ok(entries.has("/news/" + slug));

  const feed = async (name) => {
    const response = await fetch(`${site}/research/${name}.json`, { redirect: "manual" });
    assert.equal(response.status, 200);
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/i);
    return response.json();
  };
  const reports = await feed("sitemap");
  const slugs = await feed("manifest");
  assert.deepEqual(reports.map(({ slug }) => slug).sort(), slugs.sort());
  assert.deepEqual(
    [...entries.keys()].filter((path) => path.startsWith("/research/")).sort(),
    slugs.map((slug) => "/research/" + slug).sort(),
  );
  for (const { slug, lastModified } of reports) {
    assert.equal(entries.get("/research/" + slug), lastModified);
  }
  const links = new Map();
  for (const path of entries.keys()) {
    const html = await read(path);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i, path);
    const tags = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    assert.equal(tags.length, 1, path);
    assert.equal(new URL(tags[0][1]).href, canonical + path);
    links.set(path, [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"?#]*)/g)].map(([, href]) => href));
  }
  for (const path of [...retired, ...moved.keys()]) {
    assert.ok(!entries.has(path), `Obsolete sitemap entry: ${path}`);
    for (const [source, targets] of links) {
      assert.ok(!targets.includes(path), `Obsolete link from ${source} to ${path}`);
    }
  }
  const reachable = new Set(["/"]);
  for (const path of reachable) {
    for (const href of links.get(path) ?? []) reachable.add(href);
  }
  for (const path of entries.keys()) assert.ok(reachable.has(path), `Unlinked page: ${path}`);
});
