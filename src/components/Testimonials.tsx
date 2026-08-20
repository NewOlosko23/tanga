import { Quotes } from "@phosphor-icons/react";
import { featuredTestimonial, tripHighlights } from "../data/testimonials";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const SIDE_IMAGE =
  "https://image.qwenlm.ai/generated-images/d2313b16-f1c8-4b15-96e6-36c8d825495b/_result.png";

/**
 * Social proof without invented reviews. If no real quote exists yet,
 * a clearly labeled placeholder template is rendered instead.
 */
export default function Testimonials() {
  return (
    <section id="travelers" className="relative bg-parchment py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>Travelers</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-display mt-6">
              Word from <em className="italic">the road</em>.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <Quotes size={34} weight="fill" className="mt-6 text-ember" />
          </Reveal>

          {featuredTestimonial ? (
            <Reveal delay={100}>
              <blockquote>
                <p className="text-h2 mt-5 max-w-xl">
                  &ldquo;{featuredTestimonial.quote}&rdquo;
                </p>
                <footer className="text-meta mt-5 text-soft-ink">
                  <span className="font-display text-base font-semibold text-ink">
                    {featuredTestimonial.name}
                  </span>{" "}
                  · {featuredTestimonial.trip}
                </footer>
              </blockquote>
            </Reveal>
          ) : (
            <Reveal delay={100}>
              <div className="mt-5 rounded-[18px] border border-dashed border-moss/50 bg-parchment-deep p-7 md:p-8">
                <p className="font-display text-xl font-semibold text-soft-ink md:text-2xl">
                  Add a traveler quote here.
                </p>
                <p className="text-meta mt-3 max-w-md text-soft-ink/80">
                  This space is reserved for a real traveler&rsquo;s words. Swap the placeholder
                  in src/data/testimonials.ts the moment one lands, and it renders automatically.
                </p>
              </div>
            </Reveal>
          )}

          <Reveal delay={160}>
            <ul className="mt-9 grid max-w-md gap-3 sm:grid-cols-2">
              {tripHighlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm font-medium text-soft-ink">
                  <span className="mt-1.5 size-[7px] shrink-0 rounded-full bg-ember" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="img-zoom relative overflow-hidden rounded-[28px]">
            <img
              src={SIDE_IMAGE}
              alt="Travelers watching wildlife from an open 4x4 with their guide in the Kenyan bush."
              className="aspect-[5/4] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <p className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-4 py-1.5 text-meta text-parchment">
              Out there, together
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
