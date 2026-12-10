import test from "node:test";
import assert from "node:assert/strict";
import { readLanguage, preferenceCookie } from "./preference";

test("carries the selected language between marketing and research", () => {
  assert.equal(readLanguage("", null), "en");
  assert.equal(readLanguage("", "fr"), "fr");
  assert.equal(readLanguage("aerium-language=fr", "en"), "fr");
  assert.equal(readLanguage("other=1; aerium-language=en", "fr"), "en");
  assert.equal(readLanguage("aerium-language=invalid", null), "en");
  for (const host of [
    "aeriumhq.com",
    "www.aeriumhq.com",
    "research.aeriumhq.com",
  ]) {
    assert.match(preferenceCookie("fr", host), /Domain=aeriumhq\.com/);
  }
  assert.doesNotMatch(preferenceCookie("fr", "notaeriumhq.com"), /Domain=/);
  assert.doesNotMatch(preferenceCookie("fr", "localhost"), /Domain=/);
});
