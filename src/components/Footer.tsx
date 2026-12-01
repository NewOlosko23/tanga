import {
  ArrowRight,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  MapPinLine,
  Phone,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { destinations } from "../data/destinations";
import { site, socials, whatsappUrl } from "../data/site";
import { scrollToCleanHome } from "../utils/navigation";
import SafariImage from "./SafariImage";

const BACKDROP_IMAGE =
  "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png";

type FooterProps = {
  onChooseDestination: (destinationId: string) => void;
};

/**
 * Closing CTA and footer combined into one continuous dark section,
 * sharing the sunset photograph as a single background.
 */
export default function Footer({ onChooseDestination }: FooterProps) {
  const { t } = useLanguage();

  const exploreLinks = [
    { label: t.nav.links.safaris, href: "#safaris" },
    { label: t.nav.links.destinations, href: "#destinations" },
    { label: t.nav.links.experiences, href: "#experience" },
    { label: t.nav.links.about, href: "#why" },
  ];

  return (
    <footer id="contact" className="t-dark relative overflow-hidden bg-ink text-parchment">
      {/* One shared photograph behind the CTA and the footer */}
      <SafariImage
        src={BACKDROP_IMAGE}
        alt=""
        surface="dark"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-ink/80" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/75 to-ink"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Closing CTA band */}
        <div className="container-x flex flex-col gap-10 pb-14 pt-16 md:flex-row md:items-center md:justify-between md:py-20">
          <div className="max-w-xl">
            <h2 className="text-display">
              {t.footer.ctaPrefix}
              <span className="text-ember">{t.footer.ctaAccent}</span>
              {t.footer.ctaSuffix}
            </h2>
            <p className="text-body mt-5 text-parchment/85">{t.footer.ctaCopy}</p>
          </div>
          <div className="flex shrink-0 items-center">
            <a href="#enquire" className="btn btn-ember px-7 py-3.5 text-base">
              {t.footer.planButton}
              <ArrowRight size={18} weight="bold" />
            </a>
          </div>
        </div>

        {/* Hairline divider between CTA and the footer proper */}
        <div className="container-x" aria-hidden="true">
          <div className="border-t border-parchment/15" />
        </div>

        {/* Footer proper */}
        <div className="container-x grid gap-12 pb-10 pt-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-xl font-bold tracking-tight">
              Tanga<span className="ml-1.5 text-ember">Trails</span>
            </p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-parchment/80">
              {t.site.tagline}
            </p>
            <p className="font-hand mt-6 text-ember/90">{t.site.nameMeaningNote}</p>
            <ul className="mt-7 flex gap-3">
              {socials.map((s) => {
                const IconComp =
                  s.id === "tiktok" ? TiktokLogo : s.id === "instagram" ? InstagramLogo : FacebookLogo;
                return (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="press-item flex size-10 items-center justify-center rounded-full border border-parchment/20 text-parchment/80 hover:border-ember hover:text-ember"
                    >
                      <IconComp size={17} weight="fill" />
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={whatsappUrl(t.site.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="press-item flex size-10 items-center justify-center rounded-full border border-parchment/20 text-parchment/80 hover:border-ember hover:text-ember"
                >
                  <WhatsappLogo size={17} weight="fill" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label={t.footer.exploreHeading}>
            <p className="eyebrow text-moss">{t.footer.exploreHeading}</p>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[15px] text-parchment/80 transition-colors duration-200 ease-out hover:text-ember"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="text-[15px] text-parchment/80 transition-colors duration-200 ease-out hover:text-ember"
                >
                  {t.nav.planSafari}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.destinationsHeading}>
            <p className="eyebrow text-moss">{t.footer.destinationsHeading}</p>
            <ul className="mt-5 space-y-3">
              {destinations.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => onChooseDestination(d.id)}
                    className="press-item text-left text-[15px] text-parchment/80 hover:text-ember"
                  >
                    {t.destinationsSection.items[d.id].name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-moss">{t.footer.contactHeading}</p>
            <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-parchment/80">
              <li>
                <a
                  href={whatsappUrl(t.site.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-whatsapp-link"
                  className="flex items-center gap-2.5 transition-colors duration-200 ease-out hover:text-ember"
                >
                  <WhatsappLogo size={16} weight="fill" className="shrink-0 text-moss" />
                  <span>
                    {site.whatsappDisplay} {t.footer.whatsappLabel}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.telHref}
                  data-testid="footer-phone-link"
                  className="flex items-center gap-2.5 transition-colors duration-200 ease-out hover:text-ember"
                >
                  <Phone size={16} weight="bold" className="shrink-0 text-moss" />
                  <span>{site.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors duration-200 ease-out hover:text-ember"
                >
                  <EnvelopeSimple size={16} weight="bold" className="shrink-0 text-moss" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinLine size={16} weight="bold" className="mt-1 shrink-0 text-moss" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container-x flex flex-col gap-4 border-t border-parchment/10 pb-28 pt-7 sm:flex-row sm:items-center sm:justify-between md:pb-10">
          <p className="text-meta text-parchment/70">
            © 2026 {site.name}. {t.footer.copyrightSuffix}
          </p>
          <div className="flex items-center gap-6">
            <p className="text-meta text-moss">Karibu Kenya.</p>
            <a
              href="/"
              onClick={scrollToCleanHome}
              className="link-trail text-meta text-parchment/80 hover:text-ember"
            >
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
