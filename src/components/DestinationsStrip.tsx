import { useRef } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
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
 * A horizontal strip of place chips with small thumbnails.
 * Breadth, not depth: picking a chip pre-fills the enquiry form.
 */
export default function DestinationsStrip({ selected, onSelect }: DestinationsStripProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (dir: 1 | -1) => {
    stripRef.current?.scrollBy({
      left: dir * 320,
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

      <Reveal delay={100}>
        <div
          ref={stripRef}
          className="no-scrollbar snap-row mt-10 flex gap-3.5 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]"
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
                className={`group flex shrink-0 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 transition-[border-color,background-color,transform] duration-200 ease-out active:scale-[0.97] ${
                  active
                    ? "border-ember-deep bg-ember/15"
                    : "border-sand-line bg-paper hover:border-moss hover:bg-parchment-deep"
                }`}
              >
                <img
                  src={d.image}
                  alt=""
                  className="size-11 rounded-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="flex flex-col items-start text-left">
                  <span className="font-display text-[15px] font-semibold leading-tight text-ink">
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
        <Reveal delay={140}>
          <p className="text-meta mt-6 text-soft-ink/80" aria-live="polite">
            {selected
              ? `${selected} is added to your enquiry below. We will take it from there.`
              : "Tap a place to add it to your enquiry."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
