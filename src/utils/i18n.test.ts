import test from "node:test";
import assert from "node:assert/strict";
import {
  getLanguageOption,
  LANGUAGE_OPTIONS,
  normalizeLanguage,
} from "./i18n";

test("LANGUAGE_OPTIONS exposes English, French, Swahili, German, and Spanish", () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((o) => o.code),
    ["en", "fr", "sw", "de", "es"]
  );
});

test("normalizeLanguage resolves exact and regional locale codes cleanly", () => {
  assert.equal(normalizeLanguage("en"), "en");
  assert.equal(normalizeLanguage("fr-FR"), "fr");
  assert.equal(normalizeLanguage("sw-KE"), "sw");
  assert.equal(normalizeLanguage("de_AT"), "de");
  assert.equal(normalizeLanguage("ES"), "es");
});

test("normalizeLanguage falls back to English for unsupported or empty values", () => {
  assert.equal(normalizeLanguage(null), "en");
  assert.equal(normalizeLanguage(undefined), "en");
  assert.equal(normalizeLanguage(""), "en");
  assert.equal(normalizeLanguage("pt-BR"), "en");
});

test("getLanguageOption returns metadata for the requested code", () => {
  assert.deepEqual(getLanguageOption("sw"), {
    code: "sw",
    short: "SW",
    label: "Kiswahili",
  });
});
