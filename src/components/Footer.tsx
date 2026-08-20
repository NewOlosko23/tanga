import {
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  MapPinLine,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { destinations } from "../data/destinations";
import { navLinks, site, socials } from "../data/site";

type FooterProps = {
  onChooseDestination: (name: string) => void;
};

/**
 * Ink footer. Moss is used sparingly for small accent text;
 * ember is reserved for link hover states only.
 */
export default function Footer({ onChooseDestination }: FooterProps) {
  return (
    <footer id="contact" className="t-dark relative bg-ink pb-28 pt-16 text-parchment md:pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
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
                  href="https://wa.me/254700000000"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-parchment/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-meta text-parchment/50">
            © 2026 {site.name}. All roads lead somewhere.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-meta text-moss">Karibu Kenya.</p>
            <a
              href="#top"
              className="link-trail text-meta text-parchment/70 hover:text-ember"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
