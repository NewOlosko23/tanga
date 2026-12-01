import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

/**
 * Compact conversion band immediately following destination discovery:
 * prompts visitors who already know where they want to go straight into the enquiry flow.
 */
export default function DestinationPrompt() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="destination-cta-heading"
      className="relative bg-parchment pb-8 pt-2 md:pb-12"
    >
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-[22px] border border-sand-line bg-paper px-6 py-7 shadow-[0_20px_50px_-34px_oklch(21%_0.025_155/0.3)] sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-xl">
              <h2
                id="destination-cta-heading"
                className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
              >
                {t.destinationCta.title}
              </h2>
              <p className="text-body mt-2 text-soft-ink">{t.destinationCta.copy}</p>
            </div>
            <div className="shrink-0">
              <a
                href="#enquire"
                data-testid="destination-prompt-cta"
                className="btn btn-ember px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base"
              >
                {t.destinationCta.button}
                <ArrowRight size={18} weight="bold" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
