import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeLanguage } from "./language-data";

test("Arabic is accepted as the saved language", () => {
  assert.equal(normalizeLanguage("ar"), "ar");
});

test("English is the initial language when no selection exists", () => {
  assert.equal(normalizeLanguage(null), "en");
});

test("unsupported saved values cannot select an invalid language", () => {
  assert.equal(normalizeLanguage("fr"), "en");
  assert.equal(normalizeLanguage({ language: "ar" }), "en");
});