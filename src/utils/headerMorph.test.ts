import test from "node:test";
import assert from "node:assert/strict";
import {
  getHeaderPillState,
  HEADER_ENTER_PILL_Y,
  HEADER_EXIT_PILL_Y,
} from "./headerMorph";

test("getHeaderPillState returns false at top of page", () => {
  assert.equal(getHeaderPillState(0, false), false);
  assert.equal(getHeaderPillState(0, true), false);
  assert.equal(getHeaderPillState(-20, true), false);
});

test("getHeaderPillState morphs into pill once scrolled past enter threshold", () => {
  assert.equal(getHeaderPillState(HEADER_ENTER_PILL_Y, false), true);
  assert.equal(getHeaderPillState(180, false), true);
});

test("getHeaderPillState morphs back to bar when scrolled back to top", () => {
  assert.equal(getHeaderPillState(HEADER_EXIT_PILL_Y, true), false);
  assert.equal(getHeaderPillState(8, true), false);
});

test("getHeaderPillState preserves current state inside hysteresis band", () => {
  const mid = (HEADER_ENTER_PILL_Y + HEADER_EXIT_PILL_Y) / 2;
  assert.equal(getHeaderPillState(mid, false), false);
  assert.equal(getHeaderPillState(mid, true), true);
});

test("getHeaderPillState handles non-finite numbers safely", () => {
  assert.equal(getHeaderPillState(Number.NaN, true), false);
});
