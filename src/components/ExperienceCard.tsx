import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import type { Experience } from "../data/experiences";
import SafariImage from "./SafariImage";

type ExperienceCardProps = {
  experience: Experience;
  index: number;
  /** Tall hero card in the asymmetric grid. */
  tall?: boolean;
  /** Wide horizontal card (image left, copy right). */
  wide?: boolean;
};

export default function ExperienceCard({
  experience,
  index,
  tall = false,
  wide = false,
}: ExperienceCardProps) {
  const { t } = useLanguage();
  const localized = t.experiencesSection.items[experience.id];

  return (
    <a
      href="#enquire"
      className={`img-zoom group relative flex h-full overflow-hidden rounded-[18px] bg-ink ${
        wide ? "flex-col md:flex-row" : "flex-col"
      } ${tall ? "min-h-[26rem] lg:min-h-0" : wide ? "" : "min-h-[22rem] lg:min-h-0"}`}
      aria-label={`${localized.name}. ${t.experiencesSection.cardAriaSuffix}`}
    >
      {/* Photograph */}
      <div
        className={
          wide
            ? "relative overflow-hidden md:w-[46%]"
            : "absolute inset-0 overflow-hidden"
        }
      >
        <SafariImage
          src={experience.image}
          alt={localized.alt}
          surface={wide ? "light" : "dark"}
          className={
            wide
              ? "aspect-[16/10] w-full object-cover md:aspect-auto md:h-full md:w-full"
              : "h-full w-full object-cover"
          }
        />
        {!wide && (
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/5"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Copy */}
      <div
        className={
          wide
            ? "relative flex flex-1 flex-col justify-center bg-parchment-deep p-6 md:p-9"
            : tall
              ? "relative flex flex-1 flex-col justify-end p-6 md:p-8"
              : "relative flex flex-1 flex-col justify-end p-6"
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`text-meta mb-2.5 ${wide ? "text-moss" : "text-parchment/75"}`}>
              {wide
                ? `${String(index + 1).padStart(2, "0")} · ${localized.duration}`
                : `${String(index + 1).padStart(2, "0")} / 04`}
            </p>
            <h3
              className={`font-display font-semibold tracking-tight ${
                tall
                  ? "text-2xl text-parchment md:text-3xl"
                  : wide
                    ? "text-h2 text-ink"
                    : "text-h3 text-parchment md:text-xl"
              }`}
            >
              {localized.name}
            </h3>
            <p
              className={`mt-2.5 max-w-md text-sm leading-relaxed ${
                wide ? "text-soft-ink" : "text-parchment/85"
              } ${tall || wide ? "" : "line-clamp-2 md:line-clamp-none"}`}
            >
              {localized.description}
            </p>
          </div>

          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
              wide ? "bg-ink text-parchment" : "bg-ember text-ink"
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight size={18} weight="bold" />
          </span>
        </div>

        {!wide && (
          <span className="mt-5 inline-flex w-fit items-center rounded-full bg-ink/60 px-3.5 py-1.5 text-meta text-parchment">
            {localized.duration}
          </span>
        )}
      </div>
    </a>
  );
}
