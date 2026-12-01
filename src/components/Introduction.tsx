import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import SafariImage from "./SafariImage";

const INTRO_IMAGE =
  "https://image.qwenlm.ai/generated-images/29d99fb8-17db-4072-a9d4-6160a7b49c6a/_result.png";

/**
 * Editorial introduction. The photograph overlaps the text column
 * rather than sitting in a plain two-column split.
 */
export default function Introduction() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative overflow-hidden bg-parchment py-16 md:py-24 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 lg:pr-10">
          <Reveal>
            <h2 className="text-display">{t.intro.title}</h2>
          </Reveal>
          <Reveal delay={30}>
            <p className="text-body mt-6 max-w-[60ch] text-soft-ink lg:mt-7">{t.intro.p1}</p>
          </Reveal>
          <Reveal delay={60}>
            <p className="text-body mt-5 max-w-[60ch] text-soft-ink">{t.intro.p2}</p>
          </Reveal>

          <ul className="mt-9 divide-y divide-sand-line border-y border-sand-line lg:max-w-lg">
            {t.intro.facts.map((f, i) => (
              <li key={f.label}>
                <Reveal delay={90 + i * 30}>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <span className="flex items-center gap-3 font-display text-base font-semibold">
                      <span className="size-[7px] shrink-0 rounded-full bg-ember" aria-hidden="true" />
                      {f.label}
                    </span>
                    <span className="text-meta text-soft-ink/85">{f.note}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal delay={60} className="relative">
            {/* Offset frame behind the photograph */}
            <div
              className="absolute -right-4 -top-4 hidden h-full w-full rounded-[28px] border border-sand-line sm:block"
              aria-hidden="true"
            />
            <div className="img-zoom relative overflow-hidden rounded-[28px] bg-parchment-deep shadow-[0_24px_60px_-30px_oklch(21%_0.025_155/0.45)]">
              <SafariImage
                src={INTRO_IMAGE}
                alt={t.intro.imageAlt}
                surface="light"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            {/* Overlapping welcome note */}
            <div className="absolute -bottom-6 -left-3 rounded-[18px] bg-ink px-6 py-5 text-parchment shadow-lg sm:-left-8">
              <p className="font-hand text-ember">Karibu Kenya.</p>
              <p className="text-meta mt-1 text-parchment/75">{t.intro.welcomeSub}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
