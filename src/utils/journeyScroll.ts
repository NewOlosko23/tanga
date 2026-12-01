import { clamp } from "./parallax";

export type JourneyScrollState = {
  activeIndex: number;
  progress: number;
  stepProgress: number;
};

/**
 * Maps current document scrollY within the #journey runway to:
 * - activeIndex [0..count-1]
 * - progress [0..1] across the entire 4-step journey
 * - stepProgress [0..1] within the currently active step
 */
export function calculateJourneyScrollState(
  scrollY: number,
  runwayTop: number,
  runwayHeight: number,
  stickyHeight: number,
  stickyTopOffset: number,
  count: number
): JourneyScrollState {
  if (
    count <= 1 ||
    !Number.isFinite(runwayTop) ||
    !Number.isFinite(runwayHeight) ||
    !Number.isFinite(stickyHeight)
  ) {
    return { activeIndex: 0, progress: 0, stepProgress: 0 };
  }

  const startY = runwayTop - stickyTopOffset;
  const scrollableSpan = runwayHeight - stickyHeight;

  if (scrollableSpan <= 0) {
    return { activeIndex: 0, progress: 0, stepProgress: 0 };
  }

  const safeScrollY = Number.isFinite(scrollY) ? scrollY : startY;
  const progress = clamp((safeScrollY - startY) / scrollableSpan, 0, 1);
  const scaled = progress * count;
  const activeIndex = Math.min(count - 1, Math.floor(scaled));
  const rawStepProgress =
    activeIndex === count - 1 && progress >= 1 ? 1 : clamp(scaled - activeIndex, 0, 1);

  return {
    activeIndex,
    progress: Number(progress.toFixed(4)),
    stepProgress: Number(rawStepProgress.toFixed(4)),
  };
}

/**
 * Computes the document scrollY that places the #journey runway squarely
 * in the middle of step `index`'s scroll segment.
 */
export function getScrollYForJourneyStep(
  index: number,
  runwayTop: number,
  runwayHeight: number,
  stickyHeight: number,
  stickyTopOffset: number,
  count: number
): number {
  const safeCount = Math.max(1, count);
  const clampedIndex = clamp(index, 0, safeCount - 1);
  const startY = runwayTop - stickyTopOffset;
  const scrollableSpan = Math.max(0, runwayHeight - stickyHeight);
  const targetProgress = (clampedIndex + 0.5) / safeCount;
  return Math.round(startY + targetProgress * scrollableSpan);
}
