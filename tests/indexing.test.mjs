import assert from "node:assert/strict";
import test from "node:test";
import { getRoles, getArticles } from "../src/utils/content.ts";

// Run with both applications running: node --import tsx --test tests/indexing.test.mjs
const site = process.env.TEST_SITE || "http://localhost:3000";
const canonical = "https://aeriumhq.com";
async function read(path) {
  const response = await fetch(site + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("crawler files list only live, indexable pages and current public reports", async () => {
  const robots = await read("/robots.txt");
  assert.match(robots, /User-Agent: \*\s+Allow: \//i);
  assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
  const xml = await read("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.includes(canonical + "/"));
  assert.ok(urls.includes(canonical + "/research"));
  for (const { slug, private: hidden } of getRoles()) {
    assert.equal(urls.includes(canonical + "/careers/" + slug), !hidden);
  }
  for (const { slug } of getArticles()) {
    assert.ok(urls.includes(canonical + "/news/" + slug));
  }
  const reports = JSON.parse(await read("/research/manifest.json"));
  assert.deepEqual(
    urls.filter((url) => url.startsWith(canonical + "/research/")).sort(),
    reports.map((slug) => canonical + "/research/" + slug).sort(),
  );
  for (const url of urls) {
    assert.equal(new URL(url).origin, canonical);
    const html = await read(new URL(url).pathname);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i, url);
    if (url.startsWith(canonical + "/research")) {
      assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
    }
  }
});
