import { ArrowRight, MapPinLine, Quotes } from "@phosphor-icons/react";
import { testimonials } from "../data/testimonials";

function PlaceTag({ place, tone }: { place: string; tone: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-meta ${
        tone === "dark"
          ? "border-parchment/20 bg-parchment/10 text-parchment/85"
          : "border-moss/30 bg-moss/10 text-moss"
      }`}
    >
      <MapPinLine size={13} weight="bold" />
      {place}
    </span>
  );
}
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

function InitialsAvatar({ initials, tone }: { initials: string; tone: "dark" | "light" }) {
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
        tone === "dark" ? "bg-ember text-ink" : "bg-moss text-parchment"
      }`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

/**
 * Three traveler quotes in an asymmetric editorial trio:
 * one dark anchor card, two lighter companions.
 */
export default function Testimonials() {
  const [lead, second, third] = testimonials;

  return (
    <section id="travelers" className="relative bg-parchment py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>From the Road</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-display mt-6">
                Word from <em className="italic">the road</em>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-body max-w-sm text-soft-ink md:pb-2 md:text-right">
              Travelers who wandered with Tangatanga, in their own words.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12">
          {/* Lead quote: dark anchor card */}
          <Reveal className="lg:col-span-6">
            <figure className="t-dark flex h-full flex-col rounded-[28px] bg-ink p-7 md:p-10">
              <div className="flex items-center justify-between gap-4">
                <Quotes size={30} weight="fill" className="text-ember" />
                <PlaceTag place={lead.place} tone="dark" />
              </div>
              <blockquote className="mt-6 flex-1">
                <p className="font-display text-xl font-medium leading-snug text-parchment md:text-[1.7rem] md:leading-[1.35]">
                  &ldquo;{lead.quote}&rdquo;
                </p>
              </blockquote>
              <svg
                className="mt-7 h-4 w-36 text-ember/80"
                viewBox="0 0 144 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 C 30 2, 58 14, 86 8 C 106 4, 124 10, 142 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="3 7"
                />
              </svg>
              <figcaption className="mt-5 flex items-center gap-3.5">
                <InitialsAvatar initials={lead.initials} tone="dark" />
                <span>
                  <span className="block font-display text-base font-semibold text-parchment">
                    {lead.name}
                  </span>
                  <span className="text-meta text-parchment/60">{lead.trip}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Two companion quotes */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <Reveal delay={80}>
              <figure className="flex h-full flex-col rounded-[18px] border border-sand-line bg-parchment-deep p-6 md:p-8">
                <div className="mb-4">
                  <PlaceTag place={second.place} tone="light" />
                </div>
                <blockquote className="flex-1">
                  <p className="font-display text-lg font-medium leading-snug text-ink">
                    &ldquo;{second.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5">
                  <InitialsAvatar initials={second.initials} tone="light" />
                  <span>
                    <span className="block font-display text-base font-semibold text-ink">
                      {second.name}
                    </span>
                    <span className="text-meta text-soft-ink/80">{second.trip}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={140}>
              <figure className="flex h-full flex-col rounded-[18px] border border-sand-line bg-paper p-6 md:p-8">
                <div className="mb-4">
                  <PlaceTag place={third.place} tone="light" />
                </div>
                <blockquote className="flex-1">
                  <p className="font-display text-lg font-medium leading-snug text-ink">
                    &ldquo;{third.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5">
                  <InitialsAvatar initials={third.initials} tone="light" />
                  <span>
                    <span className="block font-display text-base font-semibold text-ink">
                      {third.name}
                    </span>
                    <span className="text-meta text-soft-ink/80">{third.trip}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <p className="text-meta mt-9 text-soft-ink/80">
            Want yours here next?{" "}
            <a href="#enquire" className="link-trail text-ember-deep">
              Start with a conversation
              <ArrowRight size={14} weight="bold" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
