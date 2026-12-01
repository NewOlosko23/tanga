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
 * Four concise editorial pillars aligned directly on the page canvas
 * without a card wrapper, border, or shadow.
 */
export default function WhyTangatanga() {
  const { t } = useLanguage();

  return (
    <section id="why" className="relative bg-parchment pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
          <Reveal>
            <div>
              <h2 className="text-display">{t.why.title}</h2>
              <p className="text-body mt-5 max-w-[54ch] text-soft-ink lg:mt-6">
                {t.why.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {t.why.pillars.map((pillar, i) => {
              const IconComp = PILLAR_ICONS[i] ?? Compass;
              return (
                <Reveal key={pillar.title} delay={i * 30}>
                  <div className="border-t border-dashed border-moss/40 pt-5">
                    <IconComp size={22} weight="duotone" className="text-moss" />
                    <h3 className="text-h3 mt-3.5">{pillar.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-soft-ink">
                      {pillar.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
