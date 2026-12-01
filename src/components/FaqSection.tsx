import { useState } from "react";
import { ArrowRight, CaretDown, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { site, whatsappUrl } from "../data/site";
import { toggleFaqId } from "../utils/faqToggle";
import Reveal from "./Reveal";

/**
 * Frequently Asked Questions grounded in Tanga Trails' custom safari planning
 * across Kenya: single-open accordion (240ms ease-out in, 180ms ease-in out),
 * sticky intro column, and restrained ~30ms row reveal stagger.
 */
export default function FaqSection() {
  const { t } = useLanguage();
  const items = t.faqs.items;
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.length > 0 ? [items[0].id] : []
  );

  const handleToggle = (id: string) => {
    setOpenIds((prev) => toggleFaqId(prev, id));
  };

  return (
    <section id="faqs" className="relative overflow-x-clip bg-parchment-deep py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left column: stays anchored on desktop while the FAQ stack scrolls independently */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Reveal>
            <h2 className="text-display">{t.faqs.title}</h2>
          </Reveal>
          <Reveal delay={30}>
            <p className="text-body mt-5 text-soft-ink lg:max-w-lg">{t.faqs.subtitle}</p>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-8 rounded-[18px] border border-sand-line bg-paper p-5 sm:p-6 lg:mt-9 lg:max-w-lg">
              <p className="font-display text-base font-semibold text-ink">{t.faqs.boxTitle}</p>
              <p className="text-meta mt-1.5 text-soft-ink">{t.faqs.boxCopy}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href="#contact"
                  data-testid="faq-contact-cta"
                  className="btn btn-ember px-5 py-2.5 text-sm"
                >
                  {t.faqs.contactUs}
                  <ArrowRight size={15} weight="bold" />
                </a>
                <a
                  href={whatsappUrl(t.site.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="faq-whatsapp-link"
                  className="btn btn-outline-dark px-4 py-2.5 text-sm"
                >
                  <WhatsappLogo size={16} weight="fill" className="text-moss" />
                  {t.faqs.whatsappLabel}
                </a>
              </div>
              <a
                href={site.telHref}
                data-testid="faq-phone-link"
                className="link-trail mt-3.5 text-sm text-soft-ink hover:text-ember-deep"
              >
                <Phone size={15} weight="bold" />
                {t.faqs.callLabel}: {site.whatsappDisplay}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right column: single-open FAQ accordion with restrained ~30ms initial row stagger */}
        <div className="lg:col-span-7 lg:pb-8">
          <div className="flex flex-col gap-4 sm:gap-5">
            {items.map((item, i) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <Reveal key={item.id} delay={(i % 4) * 30}>
                  <div
                    data-testid={`faq-card-${item.id}`}
                    className={`rounded-[18px] border transition-[border-color,background-color,box-shadow] duration-200 ease-in-out ${
                      isOpen
                        ? "border-moss/55 bg-paper shadow-[0_18px_40px_-28px_oklch(21%_0.025_155/0.35)]"
                        : "border-sand-line bg-paper/85 hover:border-moss/40"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="press-item flex w-full cursor-pointer items-start justify-between gap-4 rounded-[18px] px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span
                            className={`font-display text-xs font-bold tracking-wider transition-colors duration-200 ease-in-out ${
                              isOpen ? "text-ember-deep" : "text-moss"
                            }`}
                            aria-hidden="true"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">
                            {item.question}
                          </span>
                        </span>

                        <span
                          className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-200 ease-in-out ${
                            isOpen
                              ? "rotate-180 border-ember bg-ember text-ink"
                              : "border-sand-line bg-parchment text-soft-ink"
                          }`}
                          aria-hidden="true"
                        >
                          <CaretDown size={15} weight="bold" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      data-open={isOpen ? "true" : "false"}
                      className={`faq-panel grid ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pl-[3.1rem] sm:px-6 sm:pb-6 sm:pl-[3.5rem]">
                          <p className="text-body max-w-[62ch] text-soft-ink">{item.answer}</p>
                        </div>
                      </div>
                    </div>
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
