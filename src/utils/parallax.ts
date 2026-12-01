export type HeroParallaxState = {
  progress: number;
  imageY: number;
  imageScale: number;
  noteY: number;
  contentY: number;
  scrollCueOpacity: number;
};

export type StoryParallaxState = {
  enterProgress: number;
  revealProgress: number;
  imageY: number;
  imageScale: number;
  contentY: number;
  contentOpacity: number;
  scrimOpacity: number;
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes layered parallax offsets for the hero section.
 * Image bleed in Hero.tsx is 22% top / 6% bottom (128% height at -22% top),
 * so clamping `imageY` within [0, 0.20 * heroHeight] guarantees zero edge gaps.
 */
export function calculateHeroParallax(
  scrollY: number,
  heroHeight: number,
  reducedMotion = false
): HeroParallaxState {
  if (!Number.isFinite(heroHeight) || heroHeight <= 0) {
    return {
      progress: 0,
      imageY: 0,
      imageScale: 1,
      noteY: 0,
      contentY: 0,
      scrollCueOpacity: 1,
    };
  }

  const safeScrollY = Number.isFinite(scrollY) ? scrollY : 0;
  const progress = clamp(safeScrollY / heroHeight, 0, 1);
  const scrollCueOpacity = clamp(1 - progress / 0.22, 0, 1);

  if (reducedMotion) {
    return {
      progress,
      imageY: 0,
      imageScale: 1,
      noteY: 0,
      contentY: 0,
      scrollCueOpacity,
    };
  }

  return {
    progress,
    imageY: Number((progress * heroHeight * 0.2).toFixed(2)),
    imageScale: Number((1 + progress * 0.03).toFixed(4)),
    noteY: Number((-progress * heroHeight * 0.055).toFixed(2)),
    contentY: Number((-progress * heroHeight * 0.04).toFixed(2)),
    scrollCueOpacity: Number(scrollCueOpacity.toFixed(3)),
  };
}

/**
 * Computes scroll parallax for the full-screen StorySection as it enters the
 * viewport, stays full-screen across `dwellHeight`, and then reveals the
 * following HowItWorks curtain section.
 * Image bleed in StorySection.tsx is -18% top / 136% height, keeping [-8%, +12%]
 * vertical translation comfortably within bounds.
 */
export function calculateStoryParallax(
  scrollY: number,
  wrapperTop: number,
  storyHeight: number,
  viewportHeight: number,
  reducedMotion = false,
  dwellHeight = 0
): StoryParallaxState {
  if (
    !Number.isFinite(wrapperTop) ||
    !Number.isFinite(storyHeight) ||
    !Number.isFinite(viewportHeight) ||
    storyHeight <= 0 ||
    viewportHeight <= 0
  ) {
    return {
      enterProgress: 1,
      revealProgress: 0,
      imageY: 0,
      imageScale: 1,
      contentY: 0,
      contentOpacity: 1,
      scrimOpacity: 0.2,
    };
  }

  const safeScrollY = Number.isFinite(scrollY) ? scrollY : wrapperTop;
  const safeDwell = Number.isFinite(dwellHeight) && dwellHeight > 0 ? dwellHeight : 0;
  const enterProgress = clamp((safeScrollY - (wrapperTop - viewportHeight)) / viewportHeight, 0, 1);
  const dwellProgress = safeDwell > 0 ? clamp((safeScrollY - wrapperTop) / safeDwell, 0, 1) : 0;
  const revealProgress = clamp((safeScrollY - (wrapperTop + safeDwell)) / storyHeight, 0, 1);
  const contentOpacity = clamp(1 - revealProgress * 1.15, 0, 1);
  const scrimOpacity = 0.2 + revealProgress * 0.35;

  if (reducedMotion) {
    return {
      enterProgress: Number(enterProgress.toFixed(4)),
      revealProgress: Number(revealProgress.toFixed(4)),
      imageY: 0,
      imageScale: 1,
      contentY: 0,
      contentOpacity: Number(contentOpacity.toFixed(3)),
      scrimOpacity: Number(scrimOpacity.toFixed(3)),
    };
  }

  const imageY =
    (enterProgress - 1) * storyHeight * 0.08 +
    dwellProgress * storyHeight * 0.025 +
    revealProgress * storyHeight * 0.12;
  const imageScale = 1 + dwellProgress * 0.015 + revealProgress * 0.05;
  const contentY = -revealProgress * storyHeight * 0.1;

  return {
    enterProgress: Number(enterProgress.toFixed(4)),
    revealProgress: Number(revealProgress.toFixed(4)),
    imageY: Number(imageY.toFixed(2)),
    imageScale: Number(imageScale.toFixed(4)),
    contentY: Number(contentY.toFixed(2)),
    contentOpacity: Number(contentOpacity.toFixed(3)),
    scrimOpacity: Number(scrimOpacity.toFixed(3)),
  };
}
