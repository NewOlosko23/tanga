import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateJourneyScrollState,
  getScrollYForJourneyStep,
} from "./journeyScroll";

const RUNWAY_TOP = 3200;
const RUNWAY_HEIGHT = 2000;
const STICKY_HEIGHT = 600;
const STICKY_OFFSET = 88;
const COUNT = 4;

test("calculateJourneyScrollState stays on step 0 before and at runway entry", () => {
  const before = calculateJourneyScrollState(
    1800,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(before, { activeIndex: 0, progress: 0, stepProgress: 0 });

  const atStart = calculateJourneyScrollState(
    RUNWAY_TOP - STICKY_OFFSET,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(atStart, { activeIndex: 0, progress: 0, stepProgress: 0 });
});

test("calculateJourneyScrollState transitions sequentially through all 4 steps", () => {
  const visited: number[] = [];
  for (let i = 0; i < COUNT; i++) {
    const y = getScrollYForJourneyStep(
      i,
      RUNWAY_TOP,
      RUNWAY_HEIGHT,
      STICKY_HEIGHT,
      STICKY_OFFSET,
      COUNT
    );
    const state = calculateJourneyScrollState(
      y,
      RUNWAY_TOP,
      RUNWAY_HEIGHT,
      STICKY_HEIGHT,
      STICKY_OFFSET,
      COUNT
    );
    visited.push(state.activeIndex);
    assert.ok(state.stepProgress > 0.45 && state.stepProgress < 0.55);
  }
  assert.deepEqual(visited, [0, 1, 2, 3]);
});

test("calculateJourneyScrollState clamps cleanly past runway end", () => {
  const pastEnd = calculateJourneyScrollState(
    9000,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(pastEnd, { activeIndex: 3, progress: 1, stepProgress: 1 });
});

test("calculateJourneyScrollState handles degenerate dimensions safely", () => {
  const degenerate = calculateJourneyScrollState(3500, 3200, 400, 600, 88, COUNT);
  assert.deepEqual(degenerate, { activeIndex: 0, progress: 0, stepProgress: 0 });
});
