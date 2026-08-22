import { useRef, useState } from "react";
import { ArrowRight, MapPin } from "@phosphor-icons/react";
import { destinations } from "../data/destinations";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type DestinationsStripProps = {
  selected: string;
  onSelect: (name: string) => void;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * A trail manifest of places. On wide screens the seven destinations
 * read as numbered waypoints on a vertical dashed trail; on phones they
 * collapse into a swipeable row of chips. Clicking a place previews it
 * in the photograph panel; only "Plan around" leaves the section.
 */
export default function DestinationsStrip({ selected, onSelect }: DestinationsStripProps) {
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = destinations.findIndex((d) => d.name === selected);
    return idx >= 0 ? idx : 0;
  });
  const chipRowRef = useRef<HTMLDivElement>(null);
  const active = destinations[activeIndex];

  const browse = (index: number) => setActiveIndex(index);

  const browseAndReveal = (index: number) => {
    browse(index);
    // keep the tapped chip in view while the photo swaps above it
    const row = chipRowRef.current;
    const chip = row?.children[index] as HTMLElement | undefined;
    if (row && chip) {
      const target = chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2;
      row.scrollTo({ left: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  const handlePlan = () => {
    onSelect(active.name);
    document.getElementById("enquire")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section id="destinations" className="relative bg-parchment py-20 md:py-28">
      <div className="container-x">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Destinations</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-display mt-6">
                Kenya has more than <em className="italic">one story</em> to tell.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="flex items-end justify-between gap-6 lg:justify-end">
              <p className="text-body max-w-md text-soft-ink lg:text-right">
                Seven places on our map. Pick a starting point and we will shape the route
                together, or mix a few into one journey.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Manifest + live photograph */}
        <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-5 lg:gap-10">
          {/* The trail manifest */}
          <div className="order-2 lg:order-1 lg:col-span-2">
            {/* Desktop: numbered waypoints on a vertical dashed trail */}
            <ol className="relative hidden lg:block" aria-label="Kenyan destinations">
              <span
                className="absolute bottom-6 left-[19px] top-6 w-px border-l border-dashed border-moss/45"
                aria-hidden="true"
              />
              {destinations.map((d, i) => {
                const isActive = i === activeIndex;
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => browse(i)}
                      onMouseEnter={() => browse(i)}
                      onFocus={() => browse(i)}
                      aria-pressed={isActive}
                      className={`group relative -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-[10px] px-3 py-3.5 text-left transition-colors duration-200 ease-out ${
                        isActive ? "bg-parchment-deep" : "hover:bg-parchment-deep/60"
                      }`}
                    >
                      <span
                        className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border font-display text-[11px] font-bold tracking-wide transition-[background-color,border-color,color] duration-200 ease-out ${
                          isActive
                            ? "border-ember bg-ember text-ink"
                            : "border-sand-line bg-parchment text-soft-ink group-hover:border-moss group-hover:text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-display text-lg font-semibold leading-tight transition-colors duration-200 ease-out ${
                            isActive ? "text-ink" : "text-soft-ink group-hover:text-ink"
                          }`}
                        >
                          {d.name}
                        </span>
                        <span
                          className={`text-meta block truncate transition-colors duration-200 ease-out ${
                            isActive ? "text-ember-deep" : "text-soft-ink/65"
                          }`}
                        >
                          {d.note}
                        </span>
                      </span>
                      {isActive && (
                        <MapPin size={18} weight="fill" className="shrink-0 text-ember" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Mobile: swipeable chip row, fully contained */}
            <div className="relative lg:hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-parchment to-transparent"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-parchment to-transparent"
                aria-hidden="true"
              />
              <div
                ref={chipRowRef}
                className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
                role="listbox"
                aria-label="Kenyan destinations"
              >
                {destinations.map((d, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => browseAndReveal(i)}
                      className={`shrink-0 rounded-full border px-4 py-2 font-display text-sm font-semibold transition-[background-color,border-color,color] duration-200 ease-out active:scale-[0.97] ${
                        isActive
                          ? "border-ember-deep bg-ember text-ink"
                          : "border-sand-line bg-paper text-soft-ink"
                      }`}
                    >
                      {d.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-meta mt-5 text-soft-ink/80 lg:mt-7" aria-live="polite">
              {selected === active.name
                ? `${active.name} is added to your enquiry below.`
                : "Click a place to preview it. Nothing leaves this page until you are ready."}
            </p>
          </div>

          {/* The photograph panel: follows the picked place */}
          <Reveal delay={100} className="order-1 lg:order-2 lg:col-span-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[34rem]">
              <img
                key={active.id}
                src={active.image}
                alt={active.alt}
                className="dest-swap absolute inset-0 h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10"
                aria-hidden="true"
              />

              {/* Counter and progress dots */}
              <div className="absolute right-5 top-5 flex flex-col items-end gap-3 sm:right-6 sm:top-6">
                <span className="rounded-full bg-ink/60 px-3.5 py-1.5 font-display text-xs font-semibold tracking-[0.12em] text-parchment">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(destinations.length).padStart(2, "0")}
                </span>
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  {destinations.map((d, i) => (
                    <span
                      key={d.id}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out ${
                        i === activeIndex ? "w-6 bg-ember" : "w-1.5 bg-parchment/45"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Handwritten label */}
              <p className="font-hand absolute right-[8%] top-[20%] hidden -rotate-2 text-parchment/85 md:block">
                {active.name.toLowerCase()}.
              </p>

              {/* Place summary and the one action that leaves */}
              <div className="t-dark absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <div>
                  <p className="text-meta text-ember">{active.note}</p>
                  <h3 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-parchment sm:text-4xl">
                    {active.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handlePlan}
                  className="btn btn-ember w-fit shrink-0 px-6 py-3 text-sm"
                >
                  Plan around {active.name.split(" ")[0]}
                  <ArrowRight size={16} weight="bold" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
