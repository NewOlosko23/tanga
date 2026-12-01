export const HEADER_ENTER_PILL_Y = 36;
export const HEADER_EXIT_PILL_Y = 16;

/**
 * Determines whether the fixed navigation bar should be in its floating
 * pill state based on vertical scroll position, with hysteresis to prevent
 * flicker around the threshold.
 */
export function getHeaderPillState(scrollY: number, wasPill = false): boolean {
  if (!Number.isFinite(scrollY) || scrollY <= HEADER_EXIT_PILL_Y) {
    return false;
  }
  if (scrollY >= HEADER_ENTER_PILL_Y) {
    return true;
  }
  return wasPill;
}
