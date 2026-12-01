import test from "node:test";
import assert from "node:assert/strict";
import { getCleanHomeUrl } from "./navigation";

test("getCleanHomeUrl strips #top and section hashes down to /", () => {
  assert.equal(getCleanHomeUrl("http://localhost:3000/#top"), "/");
  assert.equal(getCleanHomeUrl("http://localhost:3000/#enquire"), "/");
  assert.equal(getCleanHomeUrl("https://example.com/some/path#top"), "/");
});

test("getCleanHomeUrl preserves query parameters when returning to /", () => {
  assert.equal(getCleanHomeUrl("http://localhost:3000/?utm_source=ig#top"), "/?utm_source=ig");
});
