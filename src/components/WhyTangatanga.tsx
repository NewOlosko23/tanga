import {
  ChatCircleDots,
  Compass,
  MapTrifold,
  SlidersHorizontal,
  type Icon,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

const PILLAR_ICONS: Icon[] = [Compass, MapTrifold, SlidersHorizontal, ChatCircleDots];

/**
 * Four concise pillars on a quiet field-notes panel.
 * Restrained Phosphor iconography, nothing oversized.
 */
export default function WhyTangatanga() {
  const { t } = useLanguage();

  return (
    <section id="why" className="relative bg-parchment py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="rounded-[24px] border border-sand-line bg-parchment-deep px-5 py-10 sm:rounded-[28px] sm:px-10 md:px-14 md:py-16">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
              <div>
                <h2 className="text-display">{t.why.title}</h2>
                <p className="text-body mt-5 text-soft-ink lg:mt-6 lg:max-w-lg">
                  {t.why.subtitle}
                </p>
              </div>

              <div className="grid gap-x-10 sm:grid-cols-2">
                {t.why.pillars.map((pillar, i) => {
                  const IconComp = PILLAR_ICONS[i] ?? Compass;
                  return (
                    <Reveal key={pillar.title} delay={i * 30}>
                      <div className="border-t border-dashed border-moss/40 pt-5">
                        <IconComp size={22} weight="duotone" className="text-moss" />
                        <h3 className="text-h3 mt-3.5">{pillar.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-soft-ink">{pillar.copy}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
