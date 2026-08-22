import { useRef, useState } from "react";
import { ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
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
 * A strip of place chips above a live preview panel.
 * Picking or hovering a place swaps the photograph, and confirming
 * one pre-fills the enquiry form below.
 */
export default function DestinationsStrip({ selected, onSelect }: DestinationsStripProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeName = selected || destinations[0].name;
  const activeIndex = Math.max(
    0,
    destinations.findIndex((d) => d.name === (hoveredId ? hoveredId : activeName))
  );
  const previewed = destinations[activeIndex];

  const scrollStrip = (dir: 1 | -1) => {
    stripRef.current?.scrollBy({
      left: dir * 340,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handlePick = (name: string) => {
    onSelect(name);
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section id="destinations" className="relative overflow-hidden bg-parchment py-20 md:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Destinations</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-display mt-6">
                Kenya has more than <em className="italic">one story</em> to tell.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-body mt-5 max-w-xl text-soft-ink">
                Seven places on our map. Pick a starting point and we will shape the route
                together, or mix a few into one journey.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="hidden shrink-0 md:block">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                className="flex size-11 items-center justify-center rounded-full border border-sand-line text-ink transition-colors duration-200 ease-out hover:border-moss hover:bg-moss/10"
                aria-label="Scroll destinations left"
              >
                <CaretLeft size={18} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                className="flex size-11 items-center justify-center rounded-full border border-sand-line text-ink transition-colors duration-200 ease-out hover:border-moss hover:bg-moss/10"
                aria-label="Scroll destinations right"
              >
                <CaretRight size={18} weight="bold" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Live preview panel: the image follows the picked place */}
      <div className="container-x mt-10">
        <Reveal delay={100}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-ink sm:aspect-[21/10]">
            <img
              key={previewed.id}
              src={previewed.image}
              alt={previewed.alt}
              className="dest-swap absolute inset-0 h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10"
              aria-hidden="true"
            />

            {/* Counter + progress dots */}
            <div className="absolute right-5 top-5 flex flex-col items-end gap-3 sm:right-7 sm:top-6">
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

            <p className="font-hand absolute right-[7%] top-[24%] hidden -rotate-2 text-parchment/85 lg:block">
              {previewed.name.toLowerCase()}.
            </p>

            {/* Place summary + action */}
            <div className="t-dark absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                <p className="text-meta text-ember">{previewed.note}</p>
                <h3 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-parchment sm:text-4xl">
                  {previewed.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => handlePick(previewed.name)}
                className="btn btn-ember w-fit shrink-0 px-6 py-3 text-sm"
              >
                Plan around {previewed.name.split(" ")[0]}
                <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Chip strip */}
      <Reveal delay={140}>
        <div
          ref={stripRef}
          className="no-scrollbar snap-row mt-6 flex gap-3 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]"
          role="listbox"
          aria-label="Kenyan destinations"
        >
          {destinations.map((d) => {
            const active = selected === d.name;
            return (
              <button
                key={d.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handlePick(d.name)}
                onMouseEnter={() => setHoveredId(d.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(d.id)}
                onBlur={() => setHoveredId(null)}
                className={`group flex shrink-0 items-center gap-3.5 rounded-full border py-2 pl-2 pr-5 transition-[border-color,background-color,transform] duration-200 ease-out active:scale-[0.97] ${
                  active
                    ? "border-ember-deep bg-ember/15"
                    : "border-sand-line bg-paper hover:border-moss hover:bg-parchment-deep"
                }`}
              >
                <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-sand-line">
                  <img
                    src={d.image}
                    alt=""
                    className="size-12 rounded-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="flex flex-col items-start text-left">
                  <span className="font-display text-base font-semibold leading-tight text-ink">
                    {d.name}
                  </span>
                  <span className="text-meta text-soft-ink/85">{d.note}</span>
                </span>
                <span
                  className={`ml-1 size-2 rounded-full transition-colors duration-200 ease-out ${
                    active ? "bg-ember" : "bg-sand-line group-hover:bg-moss/60"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="container-x">
        <Reveal delay={160}>
          <p className="text-meta mt-5 text-soft-ink/80" aria-live="polite">
            {selected
              ? `${selected} is added to your enquiry below. We will take it from there.`
              : "Tap a place to add it to your enquiry. Hover to preview it."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
