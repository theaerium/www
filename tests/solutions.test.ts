import test from "node:test";
import assert from "node:assert/strict";
import { mosaicFrame } from "../src/app/components/site/home/mosaic";
import { FRENCH_SCREENSHOT_COPY } from "../src/app/components/site/home/screenshot-copy.fr";

// Run against www with /research proxied to the companion Research app.
// For local production builds, set NEXT_PUBLIC_LOCAL_PREVIEW=1 on Research
// and RESEARCH_ORIGIN=http://127.0.0.1:3001 on www.

const origin = process.env.TEST_SITE || "http://localhost:3000";
const homeAnchor = (id: string) => (id === "custom-contract-manufacturing" ? "design-to-manufacture" : id);
const cases = {
  "custom-contract-manufacturing": ["fabrication", "machining", "machinery"],
  chemicals: ["coatings", "specialty", "blending"],
  distributors: ["electrical-supply", "mro", "hydraulics"],
};

async function page(path: string) {
  const response = await fetch(origin + path, { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("Marketing and Research have the same five tabs and three Solutions columns", async () => {
  for (const path of [
    "/",
    "/research",
    "/research/practical-ai-for-finance",
    "/industries/power-and-electrical",
    "/industries/engineer-to-order",
    ...Object.keys(cases).map((id) => "/industries/" + id),
  ]) {
    const body = await page(path);
    const nav = body.match(/<nav class="b-nav-links">([\s\S]+?)<\/nav>/)?.[1] || "";
    assert.deepEqual(
      [...nav.matchAll(/<(?:button|a)\b[^>]*>([^<]+)</g)].map((m) => m[1]),
      ["Product", "Solutions", "Accelerate", "Research", "Company"],
      path,
    );
    const solutions = body.split('id="mega-solutions"')[1].split('class="b-mega-featured"')[0];
    assert.deepEqual(
      [...solutions.matchAll(/class="b-mega-label">([^<]+)</g)].map((m) => m[1]),
      ["Industries", "Power and electrical", "Across industries"],
    );
    for (const id of [...Object.keys(cases), "power-and-electrical", "engineer-to-order"]) {
      assert.ok(
        solutions.includes(
          'href="' + (path.startsWith("/research") ? origin : "") + "/industries/" + id + '"',
        ),
        path + " to " + id,
      );
    }
    assert.doesNotMatch(body, /href="[^"]*manufacturing-ai-roi"/);
  }
});

test("Custom manufacturing, chemicals, and distribution each have three addressable workflows", async () => {
  const home = await page("/");
  const sitemap = await page("/sitemap.xml");
  for (const [id, examples] of Object.entries(cases)) {
    const path = "/industries/" + id;
    assert.ok(home.includes('href="/#industries-' + homeAnchor(id) + '" class="b-industry-card"'), path);
    assert.ok(sitemap.includes("<loc>https://aeriumhq.com" + path + "</loc>"));
    const source = await page(path);
    for (const name of examples) {
      assert.ok(source.includes('href="#' + name + '"'));
      assert.ok(source.includes('<article id="' + name + '"'));
      assert.match(await page("/site/industries/" + name + ".svg"), /^<svg/);
    }
  }
  assert.doesNotMatch(sitemap, /manufacturing-ai-roi/);
  assert.equal((await fetch(origin + "/manufacturing-ai-roi", { redirect: "manual" })).status, 404);
});

test("The original homepage hero, accordion, and four industry anchor links are preserved", async () => {
  const source = await page("/");
  const hero = source.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1] ?? "";
  assert.equal(hero.replace(/<[^>]+>/g, ""), "Operationalizing manufacturer data to grow margin.");
  const layers = source.split('id="platform"')[1].split("</section>")[0];
  assert.doesNotMatch(layers, /Explore the platform/);
  const section = source.split('id="use-cases"')[1].split("</section>")[0];
  const names = [...section.matchAll(/<button[^>]+class="b-accordion-trigger"[^>]*><span>(.*?)<\/span>/g)].map((m) =>
    m[1].replaceAll("&amp;", "&"),
  );
  assert.deepEqual(names, [
    "Quoting, estimation, & costing",
    "Supply Chain Planning",
    "Plant & Warehouse Operations",
  ]);
  assert.match(section, /aria-expanded="true"[^>]*><span>Quoting/);
  assert.deepEqual(
    [...source.matchAll(/href="\/#industries-([^"]+)" class="b-industry-card"/g)].map((m) => m[1]),
    ["power", ...Object.keys(cases).map(homeAnchor)],
  );
});

test("Implementation explains the two options and retired URLs go to the new pages", async () => {
  for (const [oldPath, newPath] of [
    ["/industries/design-to-manufacture", "/industries/custom-contract-manufacturing"],
    ["/implementation-and-pricing", "/implementation"],
    ["/industries/other-electrical-products", "/industries/power-and-electrical#assemblies"],
  ]) {
    const redirect = await fetch(origin + oldPath, { redirect: "manual" });
    assert.equal(redirect.status, 308);
    assert.equal(new URL(redirect.headers.get("location")!, origin).href, origin + newPath);
    const sitemap = await page("/sitemap.xml");
    assert.equal(sitemap.includes(oldPath), false);
    assert.equal(sitemap.includes("<loc>https://aeriumhq.com" + newPath.split("#")[0] + "</loc>"), true);
  }
  const guide = await page("/implementation");
  for (const item of [
    "Weeks 1–4",
    "Weeks 4–8",
    "Week 8 onward",
    "3–5 days on site",
    "optional visit",
    "no obligation to continue",
    'href="/accelerate"',
    'href="#rollout"',
  ]) {
    assert.ok(guide.includes(item), item);
  }
  const options = guide.split('id="options"')[1].split("</section>")[0];
  assert.equal(options.match(/<article>/g)?.length, 2);
  assert.ok(options.indexOf("Do we need to start with Accelerate?") > options.lastIndexOf("</article>"));
  assert.doesNotMatch(guide, /pricing|payback|Meridian|implementation-and-pricing/i);
});

const retired = {
  "transformer-manufacturers": "power-and-electrical#transformers",
  "switchgear-manufacturers": "power-and-electrical#switchgear",
  "electric-motor-manufacturers": "power-and-electrical#motors",
  "control-panel-manufacturers": "power-and-electrical#panels",
  "custom-electrical-assemblies": "power-and-electrical#assemblies",
  "metal-fabrication": "custom-contract-manufacturing#fabrication",
  "precision-machining": "custom-contract-manufacturing#machining",
  "custom-machinery": "custom-contract-manufacturing#machinery",
};

test("Old detail links lead straight to their industry tabs and stay out of the sitemap", async () => {
  const sitemap = await page("/sitemap.xml");
  const nav = (await page("/")) + (await page("/research"));
  for (const [slug, target] of Object.entries(retired)) {
    const path = "/industries/" + slug;
    const redirect = await fetch(origin + path, { redirect: "manual" });
    assert.equal(redirect.status, 308, path);
    assert.equal(
      new URL(redirect.headers.get("location")!, origin).href,
      origin + "/industries/" + target,
      path,
    );
    assert.ok(!sitemap.includes(path) && !nav.includes(path), path);
    const [sector, tab] = target.split("#");
    const body = await page("/industries/" + sector);
    assert.ok(body.includes('<article id="' + tab + '"') && body.includes('href="#' + tab + '"'), target);
    if (sector === "power-and-electrical") {
      const icon = tab === "assemblies" ? "other" : tab;
      assert.match(await page("/site/equipment/" + icon + ".svg"), /^<svg/);
      assert.ok(nav.includes("/industries/" + target + '"'), target);
    }
  }
});

test("Industry use cases follow the selector and precede the Accelerate visit", async () => {
  const titles = new Set<string>();
  for (const id of ["power-and-electrical", ...Object.keys(cases), "engineer-to-order"]) {
    const body = await page("/industries/" + id);
    const eto = id === "engineer-to-order";
    const start = body.indexOf('id="use-cases"');
    const before = body.indexOf(eto ? 'id="decision"' : 'class="ap-stories');
    const after = body.indexOf('id="accelerate"');
    assert.doesNotMatch(body, /What to measure|id="measure"|ap-outcome|ap-proof/i);
    assert.match(body.slice(after).split("</section>")[0], /three to five days/);
    assert.ok(before > 0 && before < start && after > start, id);
    const block = body.slice(start, after);
    assert.ok(block.includes("Popular use cases"));
    const names = [...block.matchAll(/<h3>(.*?)<\/h3>/g)].map((m) => m[1].replaceAll("&amp;", "&"));
    assert.equal(new Set(names).size, id === "chemicals" ? 7 : 6, id);
    names.forEach((name) => titles.add(name));
    if (id === "chemicals") {
      assert.ok(
        names.includes("Automated inside sales") && names.includes("Sales and operations planning (S&OP)"),
      );
      assert.ok(names.includes("Manufacturing data platform"));
      assert.match(block, /raw material lot.*batch records.*lab results.*customers/);
    }
    assert.ok(body.slice(after).split("</section>")[0].includes('href="/accelerate"'));
    assert.doesNotMatch(body, /ap-related|AI by department|Meridian|Explore by department/);
    assert.equal(body.match(/<h1\b/g)?.length, 1);
    if (eto) assert.equal(body.match(/<summary>/g)?.length, 3);
    for (const slug of Object.keys(retired)) assert.ok(!body.includes("/industries/" + slug), slug);
  }
  for (const title of [
    "Quoting and estimation",
    "Inventory management",
    "Production scheduling",
    "Forecasting and capacity planning",
    "Predictive maintenance and diagnostics",
    "Cost to serve and supply chain visibility",
    "Price escalations and cost rolls",
    "Manufacturing intelligence platform",
  ]) {
    assert.ok(titles.has(title), title);
  }
});

function jpegSize(data: Buffer) {
  // The homepage JPEGs use baseline encoding with a SOF0 frame header.
  const frame = data.indexOf(Buffer.from([0xff, 0xc0]));
  assert.ok(frame > 0);
  return [data.readUInt16BE(frame + 7), data.readUInt16BE(frame + 5)];
}

test("Both product tours and their translations use one full-resolution Mosaic viewport", async () => {
  const home = (await page("/")).split('id="product"')[1].split("</section>")[0];
  const body = await page("/manufacturing-data-platform");
  assert.doesNotMatch(body, /press is down|another press|machine stoppage|seven sources/i);
  assert.ok(body.includes("Ask a question in plain language"));
  assert.ok(body.includes("Aerium Mosaic") && !body.includes("/site/workflows/"));
  assert.equal(body.split('src="/site/home/product-sources.png"').length - 1, 2);
  const aspect = home.match(/--frame-aspect:([\d.]+)/)?.[1];
  assert.ok(aspect && body.includes('style="--frame-aspect:' + aspect + '"'));
  assert.match(home, /Govern AI agents and applications/);
  assert.match(home, /href="\/manufacturing-data-platform#govern"/);
  assert.match(body, /id="govern"[^>]*>Govern<\/button>/);
  const { width, height } = mosaicFrame;
  assert.equal(Number(aspect), width / height);
  for (const name of ["sources", "graph", "search", "engines"]) {
    const image = "/site/home/product-" + name + ".png";
    for (const tour of [home, body]) assert.ok(tour.includes('src="' + image + '"'), image);
    const response = await fetch(origin + image);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/png");
    const data = Buffer.from(await response.arrayBuffer());
    assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], [width, height], image);
    const copy = FRENCH_SCREENSHOT_COPY[image];
    assert.ok(copy && "labels" in copy);
    assert.deepEqual([copy.width, copy.height], [width, height]);
    if (name === "sources") {
      assert.equal(copy.labels.filter(l => l.text === "Base de données · opérationnelle").length, 2);
    }
  }
});

test("Marketing publishes the same bilingual header and footer links that Research uses", async () => {
  const response = await fetch(origin + "/api/navigation");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-robots-tag"), "noindex");
  const { version, tabs, desktopActionLabel, footer, fr } = await response.json();
  assert.equal(version, 1);
  assert.equal(tabs.length, 5);
  assert.equal(fr[desktopActionLabel], "Voir la plateforme en action");
  assert.equal(fr["Custom & Contract Manufacturing"], "Fabrication sur mesure et en sous-traitance");
  assert.ok(fr["Manufacturing data platform"]);
  const industries = footer.find((column: { title: string }) => column.title === "Industries");
  assert.deepEqual(industries.links.map(({ label }: { label: string }) => label), [
    "Power and electrical", "Custom & Contract Manufacturing", "Chemicals", "Distributors",
  ]);
  const research = (await page("/research")).split("<footer").at(-1)!.split("</footer>")[0];
  for (const html of [research, (await page("/")).split("<footer").at(-1)!.split("</footer>")[0]]) {
    assert.doesNotMatch(html, /power-and-electrical#/);
  }
  for (const column of footer) {
    for (const { href } of column.links) {
      const dest = href.startsWith("/") ? origin + href : href;
      assert.ok(research.includes('href="' + dest + '"'), dest);
    }
  }
  assert.ok(!(await page("/sitemap.xml")).includes("/api/navigation"));
});

test("Product and Use Cases share their screenshot frame and zoom control", async () => {
  const home = await page("/");
  const controls = ["product", "use-cases"].map(id => {
    const section = home.split(`id="${id}"`)[1].split("</section>")[0];
    const frame = section.match(/<div class="([^"]+)"[^>]*style="--frame-aspect:/)?.[1];
    const zoom = section.match(/<button class="([^"]+)"[^>]*aria-haspopup="dialog"/)?.[1];
    assert.ok(frame && zoom, id);
    assert.equal(section.match(/<dialog\b/g)?.length, 1, id);
    return { frame, zoom };
  });
  assert.deepEqual(controls[0], controls[1]);
});

test("The homepage serves one distinct current capture per use case plus job history", async () => {
  const home = await page("/");
  const section = home.split('id="use-cases"')[1].split("</section>")[0];
  const aspect = Number(section.match(/--frame-aspect:([\d.]+)/)?.[1]);
  assert.doesNotMatch(home, /use-cases-quote\.jpg|product-job-archive\.jpg/);
  for (const file of [
    "use-cases-quote-review",
    "use-cases-delivery",
    "use-cases-capacity",
    "product-job-history",
  ]) {
    const src = "/site/home/" + file + ".jpg";
    assert.ok(home.includes('src="' + src + '"'), src);
    const image = await fetch(origin + src);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get("content-type"), "image/jpeg");
    if (file.startsWith("use-cases-")) {
      const [width, height] = jpegSize(Buffer.from(await image.arrayBuffer()));
      const frameHeight = width / aspect;
      assert.ok(frameHeight <= height && height - frameHeight < 1, `${file} must fill the frame without cropping a row`);
    }
  }
});

test("The job archive has a separate French capture for the same six electrical jobs", async () => {
  const src = "/site/home/product-job-history.jpg";
  const localized = FRENCH_SCREENSHOT_COPY[src];
  assert.ok(localized && "src" in localized);
  const [english, french] = await Promise.all([fetch(origin + src), fetch(origin + localized.src)]);
  assert.equal(french.status, 200);
  assert.equal(french.headers.get("content-type"), "image/jpeg");
  assert.ok(!Buffer.from(await english.arrayBuffer()).equals(Buffer.from(await french.arrayBuffer())));
  assert.ok((await page("/")).includes("A power distribution diagram matched to six past jobs"));
});
