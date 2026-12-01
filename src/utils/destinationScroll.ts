import { clamp } from "./parallax";

export type DestinationScrollState = {
  activeIndex: number;
  progress: number;
};

/**
 * Maps current scroll position within the destinations runway to the active
 * destination index [0..count-1] and normalized progress [0..1].
 */
export function calculateDestinationScrollState(
  scrollY: number,
  runwayTop: number,
  runwayHeight: number,
  stickyHeight: number,
  stickyTopOffset: number,
  count: number
): DestinationScrollState {
  if (
    count <= 1 ||
    !Number.isFinite(runwayTop) ||
    !Number.isFinite(runwayHeight) ||
    !Number.isFinite(stickyHeight)
  ) {
    return { activeIndex: 0, progress: 0 };
  }

  const startY = runwayTop - stickyTopOffset;
  const scrollableSpan = runwayHeight - stickyHeight;

  if (scrollableSpan <= 0) {
    return { activeIndex: 0, progress: 0 };
  }

  const safeScrollY = Number.isFinite(scrollY) ? scrollY : startY;
  const progress = clamp((safeScrollY - startY) / scrollableSpan, 0, 1);
  const activeIndex = Math.min(count - 1, Math.floor(progress * count));

  return {
    activeIndex,
    progress: Number(progress.toFixed(4)),
  };
}

/**
 * Computes the target document scrollY that places the runway squarely
 * inside destination `index`'s scroll segment.
 */
export function getScrollYForDestination(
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
