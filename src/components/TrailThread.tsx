/**
 * The Tangatanga trail: a thin dashed thread that runs down the left
 * margin of the page on wide screens. Static wayfinding texture.
 * Waypoint dots at each section start live in the Eyebrow component.
 */
export default function TrailThread() {
  return (
    <div
      aria-hidden="true"
      className="thread-fade pointer-events-none absolute inset-y-0 z-[3] hidden w-16 min-[1440px]:block"
      style={{ left: "clamp(8px, calc((100vw - 76rem) / 4), 140px)" }}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 80 2400"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M40 0 C 14 150, 66 300, 40 450 C 14 600, 66 750, 40 900 C 14 1050, 66 1200, 40 1350 C 14 1500, 66 1650, 40 1800 C 14 1950, 66 2100, 40 2250 C 30 2320, 34 2360, 40 2400"
          stroke="var(--color-moss)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="3 10"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
