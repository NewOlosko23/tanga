import test from "node:test";
import assert from "node:assert/strict";
import { calculateFaqItemMotion, toggleFaqId } from "./faqToggle";

test("toggleFaqId opens a closed FAQ item and closes the previously open one", () => {
  assert.deepEqual(toggleFaqId(["planning-process"], "group-size"), ["group-size"]);
});

test("toggleFaqId closes an already open FAQ item", () => {
  assert.deepEqual(toggleFaqId(["group-size"], "group-size"), []);
});

test("toggleFaqId opens an item cleanly when none are open", () => {
  assert.deepEqual(toggleFaqId([], "destinations"), ["destinations"]);
});

test("toggleFaqId ignores empty IDs without mutating input", () => {
  const initial = ["planning-process"];
  assert.deepEqual(toggleFaqId(initial, ""), ["planning-process"]);
});

test("calculateFaqItemMotion settles neutrally once scrolled into reading zone", () => {
  assert.deepEqual(calculateFaqItemMotion(300, 900, 0, false), {
    y: 0,
    x: 0,
    opacity: 1,
    scale: 1,
  });
});

test("calculateFaqItemMotion staggers cards entering near bottom fold", () => {
  const first = calculateFaqItemMotion(860, 900, 0, false);
  const second = calculateFaqItemMotion(860, 900, 1, false);
  assert.ok(first.y > 0);
  assert.ok(second.x > first.x || second.y > first.y);
  assert.ok(first.opacity < 1 && second.opacity < 1);
});

test("calculateFaqItemMotion removes transforms under reduced motion", () => {
  assert.deepEqual(calculateFaqItemMotion(920, 900, 2, true), {
    y: 0,
    x: 0,
    opacity: 1,
    scale: 1,
  });
});
