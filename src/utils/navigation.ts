/**
 * Produces the clean root URL (no #top or section hash) while preserving query params if any.
 */
export function getCleanHomeUrl(currentHref: string): string {
  try {
    const parsed = new URL(currentHref, "https://tangatangatrails.local");
    return `/${parsed.search}`;
  } catch {
    return "/";
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Scrolls back to the top of the page and normalizes the URL to `/`
 * without leaving `#top` or stale hashes in the address bar.
 */
export function scrollToCleanHome(event?: { preventDefault?: () => void }): void {
  event?.preventDefault?.();

  if (typeof window === "undefined") return;

  if (window.location.pathname !== "/" || window.location.hash) {
    window.history.replaceState(null, "", getCleanHomeUrl(window.location.href));
  }

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
