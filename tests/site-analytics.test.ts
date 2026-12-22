import test from "node:test";
import assert from "node:assert/strict";
import { campaign, eligible, pageFields } from "../src/lib/site-analytics";

const site = "https://aeriumhq.com";

test("GA4 requires a positive choice, the canonical host, and a public page", () => {
  assert.ok(eligible(site, "/book-a-demo", "allow"));
  assert.equal(eligible(site, "/", null), false);
  assert.equal(eligible(site, "/", "decline"), false);
  for (const url of ["http://localhost:3000", "https://preview.vercel.app", "https://aeriumhq.com.invalid"]) {
    assert.equal(eligible(url, "/", "allow"), false);
  }
  for (const path of ["/api/accelerate/submissions", "/research/private", "/hidden", "/?email=private"]) {
    assert.equal(eligible(site, path, "allow"), false);
    assert.equal(pageFields(path, ""), null);
  }
});

test("referrals retain a source origin without a private path, query, or fragment", () => {
  assert.deepEqual(pageFields("/roi-calculator", "https://chatgpt.com/c/private?email=private#private"), {
    page_location: site + "/roi-calculator",
    page_referrer: "https://chatgpt.com",
  });
  assert.equal(pageFields("/", "about:blank")?.page_referrer, "");
  assert.equal(pageFields("/", "")?.page_referrer, "");
});

test("only known AI campaign sources survive when referrer information is absent", () => {
  assert.deepEqual(campaign("?utm_source=chatgpt.com&message=private"), {
    campaign_source: "chatgpt.com", campaign_medium: "referral",
  });
  assert.deepEqual(campaign("?utm_source=user@example.com"), {});
  assert.deepEqual(campaign("?utm_source=chatgpt.com.example"), {});
});
