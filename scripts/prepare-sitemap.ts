import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, relative } from "node:path";
import config from "../next.config";
import { articlePath, getArticles, getListedRoles, rolePath } from "../src/utils/content";

const app = "src/app";
const pages = new Map<string, string | undefined>();

// Vercel may supply a shallow checkout. Cache only verified Git dates, keyed
// by the actual source bytes, so a rebuild never gives old copy today's date.
const cache = ".next/cache/sitemap-dates.json";
const seed = "scripts/initial-sitemap-dates.json";
const dates: Record<string, string> = {};
const previous: Record<string, string> = {};
for (const file of [seed, cache]) {
  if (existsSync(file)) Object.assign(previous, JSON.parse(readFileSync(file, "utf8")));
}
const shallow = existsSync(".git/shallow") ? readFileSync(".git/shallow", "utf8").split("\n") : [];
function lastEdit(...files: string[]) {
  const hash = createHash("sha256");
  for (const file of files.sort()) hash.update(file).update("\0").update(readFileSync(file));
  const key = hash.digest("hex");
  let date = previous[key];
  if (existsSync(".git")) {
    const [commit, stamp] = execFileSync("git", ["log", "-1", "--format=%H %cs", "--", ...files],
      { encoding: "utf8" }).trim().split(" ");
    if (stamp && !shallow.includes(commit)) date = stamp;
  }
  if (date) dates[key] = date;
  return date;
}

function add(path: string, date?: string) {
  if (pages.has(path)) throw new Error(`Duplicate sitemap path: ${path}`);
  pages.set(path, date);
}

async function prepare() {
  const redirects = await config.redirects!();
  for (const entry of readdirSync(app, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/^page\.[jt]sx?$/.test(entry.name)) continue;
    const file = `${entry.parentPath}/${entry.name}`;
    const segments = relative(app, dirname(file)).split("/");
    // Parallel slots, private folders, and dynamic collections aren't static URLs.
    if (segments.some((part) => /^[_@]|\[/.test(part))) continue;
    const path = "/" + segments.filter((part) => !/^\(.*\)$/.test(part)).join("/");
    if (redirects.some((rule) => rule.source === path)) continue;
    const code = readFileSync(file, "utf8");
    if (/\b(?:permanentRedirect|redirect)\s*\(/.test(code) || /\bindex:\s*false\b/.test(code)) continue;
    // Include page-specific copy held outside the route, excluding shared chrome.
    const dependencies = [...code.matchAll(/from ["'](\.[^"']+)["']/g)]
      .map(([, source]) => relative(".", `${dirname(file)}/${source}`))
      .filter((name) => !name.includes("/components/") || /\/site\/(home|blitz|careers|faq)\//.test(name)
        || /\/platformHeroSlides$/.test(name))
      .flatMap((name) => [name + ".tsx", name + ".ts"].filter((candidate) => existsSync(candidate)));
    if (path === "/media-events") dependencies.push("src/app/media-events/MeetingRequest.tsx");
    add(path, lastEdit(file, ...dependencies));
  }
  for (const { slug, date } of getArticles()) {
    add(articlePath(slug), lastEdit(`content/news/${slug}.md`) ?? date);
  }
  for (const { slug } of getListedRoles()) {
    add(rolePath(slug), lastEdit(`content/careers/${slug}.md`));
  }
  const entries = [...pages].sort().map(([path, lastModified]) => ({ path, lastModified }));
  mkdirSync(".next/cache", { recursive: true });
  writeFileSync(cache, JSON.stringify(dates, null, 2) + "\n");
  mkdirSync("src/generated", { recursive: true });
  writeFileSync("src/generated/sitemap-pages.json", JSON.stringify(entries, null, 2) + "\n");
}

void prepare();
