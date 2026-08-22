import { ArrowRight, CaretDoubleDown } from "@phosphor-icons/react";
import Eyebrow from "./Eyebrow";

const HERO_IMAGE =
  "https://image.qwenlm.ai/generated-images/65dfd98d-d063-4c50-9d0f-bf0b348e68e0/_result.png";

/**
 * Full-bleed Maasai Mara photograph, bottom-heavy scrim, brand-rooted
 * headline, and the trail line drawing itself in once on load.
 */
export default function Hero() {
  return (
    <section id="top" className="t-dark relative flex min-h-svh items-end overflow-hidden bg-ink">
      <img
        src={HERO_IMAGE}
        alt="Elephants crossing golden savanna under a lone acacia tree at sunset in the Maasai Mara, Kenya."
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        decoding="async"
      />
      {/* Bottom-heavy scrim for legibility, never a flat overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/15" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent" aria-hidden="true" />

      {/* Handwritten destination note, small and off to one side */}
      <p
        className="font-hand hero-rise absolute right-[7%] top-[26%] hidden -rotate-3 text-parchment/90 sm:block"
        style={{ animationDelay: "900ms" }}
      >
        Maasai Mara.
        <svg
          className="absolute -bottom-5 left-2 h-5 w-14 text-parchment/70"
          viewBox="0 0 56 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 4 C 16 14, 34 16, 50 10 M50 10 l-7 -4 M50 10 l-8 2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </p>

      <div className="container-x relative pb-24 pt-36 md:pb-28">
        <div className="max-w-3xl">
          <div className="hero-rise" style={{ animationDelay: "80ms" }}>
            <Eyebrow tone="dark">Safaris · Wildlife · Kenya</Eyebrow>
          </div>

          <h1 className="text-hero hero-rise mt-6 text-parchment" style={{ animationDelay: "180ms" }}>
            Born to wander.
            <br />
            Built for the <em className="italic text-ember">wild</em>.
          </h1>

          <p
            className="text-body hero-rise mt-6 max-w-xl text-parchment/85"
            style={{ animationDelay: "300ms" }}
          >
            Safari and wildlife travel across Kenya, planned around the traveler, one trip at a
            time.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "420ms" }}>
            <a href="#enquire" className="btn btn-ember px-7 py-3.5 text-base">
              Plan My Safari
              <ArrowRight size={18} weight="bold" />
            </a>
            <a href="#safaris" className="btn btn-outline-light px-7 py-3.5 text-base">
              See Our Experiences
            </a>
          </div>

          {/* The trail line: draws in once on first load */}
          <div className="hero-rise mt-10" style={{ animationDelay: "520ms" }}>
            <svg
              className="h-14 w-full max-w-[34rem] text-ember"
              viewBox="0 0 560 60"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <mask id="hero-trail-mask">
                  <path
                    className="trail-draw-mask"
                    d="M8 42 C 100 6, 190 54, 288 30 C 372 10, 458 50, 544 22"
                    pathLength={1}
                    stroke="#fff"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </mask>
              </defs>
              <path
                d="M8 42 C 100 6, 190 54, 288 30 C 372 10, 458 50, 544 22"
                pathLength={1}
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="0.005 0.016"
                fill="none"
                mask="url(#hero-trail-mask)"
              />
              <circle className="trail-dot" cx="8" cy="42" r="4" fill="currentColor" />
              <circle className="trail-dot" cx="544" cy="22" r="5" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Quiet scroll cue */}
      <a
        href="#experience"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-parchment/60 transition-colors duration-200 ease-out hover:text-ember md:flex"
        aria-label="Scroll to the Tangatanga experience"
      >
        <span className="eyebrow">Wander on</span>
        <CaretDoubleDown size={16} weight="bold" />
      </a>
    </section>
  );
}
