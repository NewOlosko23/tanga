import { ArrowRight, MapPinLine, Quotes } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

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
  const { t } = useLanguage();
  const [lead, second, third] = t.testimonials.items;

  return (
    <section id="travelers" className="relative bg-parchment py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-display">{t.testimonials.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={30}>
            <p className="text-body text-soft-ink md:max-w-md md:pb-2 md:text-right">
              {t.testimonials.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12">
          {/* Lead quote: dark anchor card */}
          <Reveal className="lg:col-span-6">
            <figure className="t-dark flex h-full flex-col rounded-[24px] bg-ink p-6 sm:rounded-[28px] md:p-10">
              <div className="flex items-center justify-between gap-4">
                <Quotes size={30} weight="fill" className="text-ember" />
                <PlaceTag place={lead.place} tone="dark" />
              </div>
              <blockquote className="mt-6 flex-1">
                <p className="font-display text-lg font-medium leading-[1.45] text-parchment md:text-2xl md:leading-[1.4]">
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
            <Reveal delay={30}>
              <figure className="flex h-full flex-col rounded-[18px] border border-sand-line bg-parchment-deep p-6 md:p-8">
                <div className="mb-4">
                  <PlaceTag place={second.place} tone="light" />
                </div>
                <blockquote className="flex-1">
                  <p className="font-display text-base font-medium leading-[1.45] text-ink sm:text-lg">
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

            <Reveal delay={60}>
              <figure className="flex h-full flex-col rounded-[18px] border border-sand-line bg-paper p-6 md:p-8">
                <div className="mb-4">
                  <PlaceTag place={third.place} tone="light" />
                </div>
                <blockquote className="flex-1">
                  <p className="font-display text-base font-medium leading-[1.45] text-ink sm:text-lg">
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

        <Reveal delay={60}>
          <p className="text-meta mt-9 text-soft-ink/80">
            {t.testimonials.footerPrompt}{" "}
            <a href="#enquire" className="link-trail text-ember-deep">
              {t.testimonials.footerLink}
              <ArrowRight size={14} weight="bold" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
