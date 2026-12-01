import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDestinationScrollState,
  getScrollYForDestination,
} from "./destinationScroll";

const RUNWAY_TOP = 2000;
const RUNWAY_HEIGHT = 2800;
const STICKY_HEIGHT = 700;
const STICKY_OFFSET = 80;
const COUNT = 7;

test("calculateDestinationScrollState starts at index 0 before and at runway start", () => {
  const before = calculateDestinationScrollState(
    1200,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(before, { activeIndex: 0, progress: 0 });

  const atStart = calculateDestinationScrollState(
    RUNWAY_TOP - STICKY_OFFSET,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(atStart, { activeIndex: 0, progress: 0 });
});

test("calculateDestinationScrollState progresses sequentially through all 7 destinations", () => {
  const seenIndices: number[] = [];
  for (let i = 0; i < COUNT; i++) {
    const targetY = getScrollYForDestination(
      i,
      RUNWAY_TOP,
      RUNWAY_HEIGHT,
      STICKY_HEIGHT,
      STICKY_OFFSET,
      COUNT
    );
    const state = calculateDestinationScrollState(
      targetY,
      RUNWAY_TOP,
      RUNWAY_HEIGHT,
      STICKY_HEIGHT,
      STICKY_OFFSET,
      COUNT
    );
    seenIndices.push(state.activeIndex);
  }
  assert.deepEqual(seenIndices, [0, 1, 2, 3, 4, 5, 6]);
});

test("calculateDestinationScrollState clamps at last destination beyond runway end", () => {
  const pastEnd = calculateDestinationScrollState(
    9000,
    RUNWAY_TOP,
    RUNWAY_HEIGHT,
    STICKY_HEIGHT,
    STICKY_OFFSET,
    COUNT
  );
  assert.deepEqual(pastEnd, { activeIndex: 6, progress: 1 });
});

test("calculateDestinationScrollState handles degenerate runway height safely", () => {
  const flat = calculateDestinationScrollState(2500, 2000, 500, 700, 80, COUNT);
  assert.deepEqual(flat, { activeIndex: 0, progress: 0 });
});
