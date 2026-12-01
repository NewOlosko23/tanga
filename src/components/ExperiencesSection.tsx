import { useLanguage } from "../context/LanguageContext";
import { experiences, type ExperienceId } from "../data/experiences";
import ExperienceCard from "./ExperienceCard";
import Reveal from "./Reveal";

type ExperiencesSectionProps = {
  onSelectExperience?: (experienceId: ExperienceId) => void;
};

/**
 * Featured experiences in an asymmetric editorial grid:
 * one tall anchor card, two stacked, one wide custom-safari card.
 */
export default function ExperiencesSection({ onSelectExperience }: ExperiencesSectionProps) {
  const { t } = useLanguage();
  const [bigFive, sunset, culture, custom] = experiences;

  return (
    <section id="safaris" className="relative bg-parchment-deep py-16 md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-display">{t.experiencesSection.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={30}>
            <p className="text-body text-soft-ink md:max-w-md md:pb-2 md:text-right">
              {t.experiencesSection.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:mt-14 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(17rem,1fr))]">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <ExperienceCard
              experience={bigFive}
              index={0}
              tall
              onSelect={onSelectExperience}
            />
          </Reveal>
          <Reveal delay={30} className="lg:col-span-5">
            <ExperienceCard experience={sunset} index={1} onSelect={onSelectExperience} />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-5">
            <ExperienceCard experience={culture} index={2} onSelect={onSelectExperience} />
          </Reveal>
          <Reveal delay={90} className="lg:col-span-12">
            <ExperienceCard experience={custom} index={3} wide onSelect={onSelectExperience} />
          </Reveal>
        </div>

        <Reveal delay={90}>
          <p className="text-meta mt-8 text-soft-ink/80">
            {t.experiencesSection.footerPrompt}{" "}
            <a href="#enquire" className="link-trail text-ember-deep">
              {t.experiencesSection.footerLink}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
