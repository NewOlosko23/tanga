import { useLanguage } from "../context/LanguageContext";
import { partners, type PartnerLogo } from "../data/partners";

const LOGO_SIZE_BY_ID: Record<string, string> = {
  tra: "h-[4.1rem] sm:h-[4.9rem]",
  "ministry-of-tourism": "h-[3rem] sm:h-[3.55rem]",
  ktb: "h-[4rem] sm:h-[4.75rem]",
  "magical-kenya": "h-[5.2rem] sm:h-[6.2rem] brightness-[1.03]",
  kws: "h-[6.8rem] sm:h-[8.15rem]",
  kato: "h-[2.85rem] sm:h-[3.35rem]",
};

function PartnerTile({
  partner,
  decorative = false,
}: {
  partner: PartnerLogo;
  decorative?: boolean;
}) {
  const sizeClass = LOGO_SIZE_BY_ID[partner.id] ?? "h-12 sm:h-14";

  return (
    <li
      aria-hidden={decorative || undefined}
      className={decorative ? "partner-marquee-clone shrink-0" : "shrink-0"}
    >
      <div
        title={partner.name}
        tabIndex={decorative ? -1 : 0}
        aria-label={decorative ? undefined : partner.name}
        className="partner-logo-item flex h-16 items-center justify-center rounded-md px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/55 sm:h-20 sm:px-4"
      >
        <span className="partner-logo-media flex items-center justify-center">
          <img
            src={partner.logo}
            alt={decorative ? "" : partner.name}
            loading="eager"
            decoding="async"
            className={`w-auto max-w-none object-contain ${sizeClass}`}
          />
        </span>
      </div>
    </li>
  );
}

/**
 * Continuous horizontal logo marquee placed directly beneath the hero.
 * Plain white strip with zero card borders or shadows; pauses on hover
 * or keyboard focus and cleanly enlarges the active logo.
 */
export default function TrustedBy() {
  const { t } = useLanguage();

  return (
    <section
      id="trusted-by"
      aria-label={t.trustedBy.listAria}
      className="relative overflow-x-clip bg-white py-5 md:py-6"
    >
      <div className="partner-marquee relative overflow-hidden py-4">
        <ul className="partner-marquee-track flex w-max items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
          {/* Primary track: 5 unique partners read by screen readers + 5 clones to exceed 1440px viewport width */}
          {partners.map((partner) => (
            <PartnerTile key={`a-${partner.id}`} partner={partner} />
          ))}
          {partners.map((partner) => (
            <PartnerTile key={`b-${partner.id}`} partner={partner} decorative />
          ))}

          {/* Mirrored half for seamless -50% CSS translate3d loop */}
          {partners.map((partner) => (
            <PartnerTile key={`c-${partner.id}`} partner={partner} decorative />
          ))}
          {partners.map((partner) => (
            <PartnerTile key={`d-${partner.id}`} partner={partner} decorative />
          ))}
        </ul>
      </div>
    </section>
  );
}
