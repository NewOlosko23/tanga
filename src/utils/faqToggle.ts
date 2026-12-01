export type FaqMotionState = {
  y: number;
  x: number;
  opacity: number;
  scale: number;
};

/**
 * Toggles an FAQ item ID in single-open accordion mode:
 * - Clicking an already open item closes it (`[]`)
 * - Clicking a closed item opens it while closing any previously open item (`[id]`)
 */
export function toggleFaqId(openIds: string[], id: string): string[] {
  if (!id) return openIds;
  return openIds.includes(id) ? [] : [id];
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes independent scroll-stagger transform & opacity for an FAQ card
 * entering from the bottom of the viewport. Once a card reaches its reading
 * position (or above), it settles completely neutral (x=0, y=0, scale=1, opacity=1).
 */
export function calculateFaqItemMotion(
  rectTop: number,
  viewportHeight: number,
  index: number,
  reducedMotion = false
): FaqMotionState {
  if (
    reducedMotion ||
    !Number.isFinite(rectTop) ||
    !Number.isFinite(viewportHeight) ||
    viewportHeight <= 0
  ) {
    return { y: 0, x: 0, opacity: 1, scale: 1 };
  }

  const staggerBand = (index % 3) * 0.05;
  const settledTop = viewportHeight * (0.74 - staggerBand * 0.35);
  const entryTop = viewportHeight * (1.06 + staggerBand * 0.65);

  const rawProgress = clamp((entryTop - rectTop) / (entryTop - settledTop), 0, 1);
  const eased = 1 - Math.pow(1 - rawProgress, 3);
  const remaining = 1 - eased;

  const horizontalOffset = 14 + (index % 2 === 0 ? 0 : 8);

  return {
    y: Number((28 * remaining).toFixed(2)),
    x: Number((horizontalOffset * remaining).toFixed(2)),
    opacity: Number((0.2 + 0.8 * eased).toFixed(3)),
    scale: Number((0.97 + 0.03 * eased).toFixed(4)),
  };
}
