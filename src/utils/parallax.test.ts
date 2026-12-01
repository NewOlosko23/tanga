import test from "node:test";
import assert from "node:assert/strict";
import { calculateHeroParallax, calculateStoryParallax, clamp } from "./parallax";

test("clamp constrains values within [min, max]", () => {
  assert.equal(clamp(-10, 0, 1), 0);
  assert.equal(clamp(0.45, 0, 1), 0.45);
  assert.equal(clamp(2.5, 0, 1), 1);
});

test("calculateHeroParallax returns neutral transforms at scrollY = 0", () => {
  const state = calculateHeroParallax(0, 900, false);
  assert.deepEqual(state, {
    progress: 0,
    imageY: 0,
    imageScale: 1,
    noteY: 0,
    contentY: 0,
    scrollCueOpacity: 1,
  });
});

test("calculateHeroParallax produces bounded multi-plane offsets mid-scroll", () => {
  const state = calculateHeroParallax(450, 900, false);
  assert.equal(state.progress, 0.5);
  assert.equal(state.imageY, 90);
  assert.equal(state.imageScale, 1.015);
  assert.equal(state.noteY, -24.75);
  assert.equal(state.contentY, -18);
  assert.equal(state.scrollCueOpacity, 0);
});

test("calculateHeroParallax clamps past heroHeight so image bleed never exposes gaps", () => {
  const state = calculateHeroParallax(2400, 900, false);
  assert.equal(state.progress, 1);
  assert.equal(state.imageY, 180);
  assert.equal(state.imageScale, 1.03);
  assert.equal(state.noteY, -49.5);
  assert.equal(state.contentY, -36);
  assert.equal(state.scrollCueOpacity, 0);
});

test("calculateHeroParallax clamps negative overscroll and invalid heroHeight safely", () => {
  const overscroll = calculateHeroParallax(-120, 900, false);
  assert.equal(overscroll.progress, 0);
  assert.equal(overscroll.imageY, 0);

  const zeroHero = calculateHeroParallax(300, 0, false);
  assert.equal(zeroHero.progress, 0);
  assert.equal(zeroHero.imageY, 0);
  assert.equal(zeroHero.imageScale, 1);
});

test("calculateHeroParallax removes transforms when reduced motion is preferred", () => {
  const state = calculateHeroParallax(450, 900, true);
  assert.equal(state.progress, 0.5);
  assert.equal(state.imageY, 0);
  assert.equal(state.imageScale, 1);
  assert.equal(state.noteY, 0);
  assert.equal(state.contentY, 0);
  assert.equal(state.scrollCueOpacity, 0);
});

test("calculateStoryParallax computes entrance and curtain-reveal parallax cleanly", () => {
  // Full screen pinned right at wrapperTop
  const pinned = calculateStoryParallax(5000, 5000, 900, 900, false);
  assert.deepEqual(pinned, {
    enterProgress: 1,
    revealProgress: 0,
    imageY: 0,
    imageScale: 1,
    contentY: 0,
    contentOpacity: 1,
    scrimOpacity: 0.2,
  });

  // Halfway covered by following HowItWorks section
  const revealing = calculateStoryParallax(5450, 5000, 900, 900, false);
  assert.equal(revealing.enterProgress, 1);
  assert.equal(revealing.revealProgress, 0.5);
  assert.equal(revealing.imageY, 54);
  assert.equal(revealing.imageScale, 1.025);
  assert.equal(revealing.contentY, -45);
  assert.equal(revealing.contentOpacity, 0.425);
  assert.equal(revealing.scrimOpacity, 0.375);

  // Reduced motion drops transforms
  const reduced = calculateStoryParallax(5450, 5000, 900, 900, true);
  assert.equal(reduced.imageY, 0);
  assert.equal(reduced.imageScale, 1);
  assert.equal(reduced.contentY, 0);

  // Full-screen dwell preserves full CTA opacity before curtain scroll starts
  const dwelling = calculateStoryParallax(5200, 5000, 900, 900, false, 400);
  assert.equal(dwelling.revealProgress, 0);
  assert.equal(dwelling.contentOpacity, 1);
  assert.equal(dwelling.scrimOpacity, 0.2);

  // After dwell completes, curtain reveal progresses smoothly
  const postDwell = calculateStoryParallax(5850, 5000, 900, 900, false, 400);
  assert.equal(postDwell.revealProgress, 0.5);
  assert.ok(postDwell.contentOpacity < 1);
});
