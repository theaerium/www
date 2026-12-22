import pages from "@/generated/sitemap-pages.json";

const publicPaths = new Set(pages.map(({ path }) => path));
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const analyticsEnabled = !!id && /^G-[A-Z0-9]+$/.test(id);
export const preferenceKey = "aerium-google-analytics";
export type Choice = "allow" | "decline";

export function publicPage(path: string) {
  return publicPaths.has(path);
}

// Only send canonical public paths. Never forward query strings, fragments,
// form values, booking identifiers, or an incoming referrer's full URL.
export function pageFields(path: string, referrer: string) {
  if (!publicPage(path)) return null;
  let origin = "";
  try {
    const ref = new URL(referrer);
    if (["https:", "http:"].includes(ref.protocol)) origin = ref.origin;
  } catch {
    // Direct navigation has no referrer.
  }
  return { page_location: "https://aeriumhq.com" + path, page_referrer: origin };
}

// Retain known AI source tags when a browser omits its referrer. Unrecognized
// values are ignored so a free-text parameter never reaches Google.
const sources = new Set([
  "chatgpt.com", "chat.openai.com", "perplexity.ai", "claude.ai", "gemini.google.com",
  "copilot.microsoft.com", "grok.com", "you.com",
]);

export function campaign(search: string) {
  const source = new URLSearchParams(search).get("utm_source")?.toLowerCase();
  return source && sources.has(source)
    ? { campaign_source: source, campaign_medium: "referral" }
    : {};
}

export function eligible(origin: string, path: string, choice: Choice | null) {
  return origin === "https://aeriumhq.com" && publicPage(path) && choice === "allow";
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

// The Google tag counts the first page at configuration time. Only later
// client-side navigations need an explicit page_view.
export function pageAction(initialized: boolean, previous: string, path: string) {
  if (!publicPage(path) || previous === path) return "skip";
  return initialized ? "navigate" : "configure";
}

let active = false;
let lastPath = "";
let initialized = false;

export function recordPage(path: string, choice: Choice | null) {
  if (!analyticsEnabled) return;
  active = eligible(location.origin, path, choice);
  window[`ga-disable-${id}`] = !active;
  if (!active) {
    lastPath = "";
    return;
  }
  const action = pageAction(initialized, lastPath, path);
  if (action === "skip") return;
  const fields = pageFields(path, lastPath ? location.origin : document.referrer);
  if (!fields) return;
  const resume = initialized && !lastPath;
  lastPath = path;
  if (action === "configure") {
    initialized = true;
    window.dataLayer ??= [];
    window.gtag ??= function () {
      // gtag consumes an Arguments object in its command queue.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("set", fields);
    window.gtag("config", id, {
      ...campaign(location.search),
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_flags: "SameSite=Lax;Secure",
    });
    const tag = document.createElement("script");
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    tag.async = true;
    tag.referrerPolicy = "origin";
    document.head.appendChild(tag);
    return;
  }
  if (resume) window.gtag?.("consent", "update", { analytics_storage: "granted" });
  window.gtag?.("set", fields);
  window.gtag?.("event", "page_view", { ...fields, page_title: document.title });
}

export function withdrawAnalytics() {
  active = false;
  lastPath = "";
  if (!analyticsEnabled || location.origin !== "https://aeriumhq.com") return;
  window[`ga-disable-${id}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && name !== "_ga_" + id?.slice(2)) continue;
    const expiry = name + "=; Path=/; Max-Age=0; Secure";
    document.cookie = expiry;
    document.cookie = expiry + "; Domain=aeriumhq.com";
  }
}

export function trackLead(kind: "demo_booking" | "accelerate_booking") {
  if (!active || !publicPage(location.pathname)) return;
  window.gtag?.("event", "generate_lead", { lead_source: kind });
}

export function trackInterest(kind: "accelerate_intake" | "roi_calculator_used") {
  if (!active || !publicPage(location.pathname)) return;
  window.gtag?.("event", kind);
}
