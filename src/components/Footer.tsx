import {
  ArrowRight,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  MapPinLine,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { destinations } from "../data/destinations";
import { defaultWhatsappMessage, navLinks, site, socials, whatsappUrl } from "../data/site";

const BACKDROP_IMAGE =
  "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png";

type FooterProps = {
  onChooseDestination: (name: string) => void;
};

/**
 * Closing CTA and footer combined into one continuous dark section,
 * sharing the sunset photograph as a single background.
 */
export default function Footer({ onChooseDestination }: FooterProps) {
  return (
    <footer id="contact" className="t-dark relative overflow-hidden bg-ink text-parchment">
      {/* One shared photograph behind the CTA and the footer */}
      <img
        src={BACKDROP_IMAGE}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-ink/80" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/75 to-ink"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Closing CTA band */}
        <div className="container-x flex flex-col gap-10 pb-16 pt-20 md:flex-row md:items-center md:justify-between md:pb-20 md:pt-24">
          <div className="max-w-xl">
            <h2 className="text-display">
              Prefer to talk it <em className="italic text-ember">through</em>?
            </h2>
            <p className="text-body mt-5 text-parchment/80">
              Send a message and the conversation starts there. No waiting on hold, no talking to
              strangers. Just you, Tangatanga, and the open road.
            </p>
          </div>
          <div className="flex flex-col gap-3.5 sm:flex-row md:flex-col lg:flex-row">
            <a
              href={whatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ember px-7 py-3.5 text-base"
            >
              <WhatsappLogo size={19} weight="fill" />
              WhatsApp Tangatanga Trails
            </a>
            <a href="#enquire" className="btn btn-outline-light px-7 py-3.5 text-base">
              Plan My Safari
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
              Tangatanga<span className="ml-1.5 font-semibold italic text-ember">Trails</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-parchment/70">
              {site.tagline}
            </p>
            <p className="font-hand mt-6 text-ember/90">tangatanga: to wander.</p>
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
                      className="flex size-10 items-center justify-center rounded-full border border-parchment/20 text-parchment/80 transition-[border-color,color] duration-200 ease-out hover:border-ember hover:text-ember"
                    >
                      <IconComp size={17} weight="fill" />
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={whatsappUrl(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex size-10 items-center justify-center rounded-full border border-parchment/20 text-parchment/80 transition-[border-color,color] duration-200 ease-out hover:border-ember hover:text-ember"
                >
                  <WhatsappLogo size={17} weight="fill" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-moss">Explore</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-parchment/75 transition-colors duration-200 ease-out hover:text-ember"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="text-sm text-parchment/75 transition-colors duration-200 ease-out hover:text-ember"
                >
                  Plan My Safari
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Destinations">
            <p className="eyebrow text-moss">Destinations</p>
            <ul className="mt-5 space-y-3">
              {destinations.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => onChooseDestination(d.name)}
                    className="text-left text-sm text-parchment/75 transition-colors duration-200 ease-out hover:text-ember"
                  >
                    {d.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-moss">Contact</p>
            <ul className="mt-5 space-y-3.5 text-sm text-parchment/75">
              <li>
                <a
                  href={`https://wa.me/${site.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors duration-200 ease-out hover:text-ember"
                >
                  <WhatsappLogo size={16} weight="fill" className="text-moss" />
                  {site.whatsappDisplay} (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors duration-200 ease-out hover:text-ember"
                >
                  <EnvelopeSimple size={16} weight="bold" className="text-moss" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPinLine size={16} weight="bold" className="text-moss" />
                {site.location}
              </li>
            </ul>
            <p className="text-meta mt-6 max-w-xs text-parchment/50">
              Enquiries are answered over WhatsApp, the way Kenyan travel planning actually
              happens.
            </p>
          </div>
        </div>

        <div className="container-x flex flex-col gap-4 border-t border-parchment/10 pb-28 pt-7 sm:flex-row sm:items-center sm:justify-between md:pb-10">
          <p className="text-meta text-parchment/50">
            © 2026 {site.name}. All roads lead somewhere.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-meta text-moss">Karibu Kenya.</p>
            <a href="#top" className="link-trail text-meta text-parchment/70 hover:text-ember">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
