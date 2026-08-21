import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  Play,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { socials, whatsappUrl, defaultWhatsappMessage } from "../data/site";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type Tile = {
  src: string;
  alt: string;
  caption: string;
  platform: "tiktok" | "instagram";
  className: string;
};

/**
 * Bento grid of moments from the road. Tall anchor tile, varied
 * spans, captions that name the experience in each frame.
 */
const tiles: Tile[] = [
  {
    src: "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png",
    alt: "Giraffes silhouetted against a deep orange Kenyan sunset.",
    caption: "Sunset drive, savanna light",
    platform: "tiktok",
    className: "col-span-2 aspect-[16/10] lg:col-span-5 lg:row-span-2 lg:aspect-auto lg:h-full",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/4d19f89f-4e7f-4413-897e-b00d88415f19/_result.png",
    alt: "Flamingos gathered on the shallow pink waters of Lake Nakuru.",
    caption: "Pink morning, Lake Nakuru",
    platform: "instagram",
    className: "aspect-[4/5] lg:col-span-4",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/56dafb50-e4d7-410b-ae10-1de98d052bb3/_result.png",
    alt: "Hot air balloons drifting over the Maasai Mara at dawn.",
    caption: "Balloon dawn over the Mara",
    platform: "tiktok",
    className: "aspect-[4/5] lg:col-span-3",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/79c8eb4e-ac6b-42cc-af24-0e0ae683e02a/_result.png",
    alt: "A lioness resting in tall golden grass, watching the plains.",
    caption: "Big cat country, on patrol",
    platform: "tiktok",
    className: "aspect-[4/5] lg:col-span-3",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/d570d453-cccd-48f9-8cfb-2bd272080378/_result.png",
    alt: "A dhow boat gliding over turquoise water off Diani Beach.",
    caption: "Coast wind-down, Diani",
    platform: "instagram",
    className: "aspect-[4/5] lg:col-span-4",
  },
];

const platformUrl: Record<Tile["platform"], string> = {
  tiktok: socials[0].url,
  instagram: socials[1].url,
};

export default function SocialSection() {
  return (
    <section id="social" className="relative bg-parchment-deep py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow>Follow the Journey</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-display mt-6">
                Follow the <em className="italic">journey</em>.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-body mt-5 text-soft-ink">
                See where the road leads next. Clips and frames from real trips, posted as they
                happen.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <ul className="flex flex-wrap gap-3">
              {socials.map((s) => {
                const IconComp =
                  s.id === "tiktok"
                    ? TiktokLogo
                    : s.id === "instagram"
                      ? InstagramLogo
                      : FacebookLogo;
                return (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-full border border-sand-line bg-paper py-2 pl-3 pr-5 transition-[border-color,background-color] duration-200 ease-out hover:border-moss hover:bg-parchment"
                    >
                      <IconComp size={18} weight="fill" className="text-moss" />
                      <span className="font-display text-sm font-semibold text-ink">
                        {s.handle}
                      </span>
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={whatsappUrl(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-full border border-sand-line bg-paper py-2 pl-3 pr-5 transition-[border-color,background-color] duration-200 ease-out hover:border-moss hover:bg-parchment"
                >
                  <WhatsappLogo size={18} weight="fill" className="text-moss" />
                  <span className="font-display text-sm font-semibold text-ink">WhatsApp</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-12">
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-12 lg:grid-rows-2">
          {tiles.map((tile, i) => (
            <Reveal key={tile.src} delay={i * 60} className={tile.className}>
              <a
                href={platformUrl[tile.platform]}
                target="_blank"
                rel="noopener noreferrer"
                className="img-zoom group relative block h-full overflow-hidden rounded-[18px] bg-ink"
                aria-label={`${tile.caption}. Watch more on ${
                  tile.platform === "tiktok" ? "TikTok" : "Instagram"
                }.`}
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent transition-opacity duration-200 ease-out group-hover:from-ink/85"
                  aria-hidden="true"
                />

                <span
                  className="absolute left-3.5 top-3.5 flex size-9 items-center justify-center rounded-full bg-ink/65 text-parchment sm:left-4 sm:top-4"
                  aria-hidden="true"
                >
                  {tile.platform === "tiktok" ? (
                    <Play size={14} weight="fill" />
                  ) : (
                    <InstagramLogo size={15} weight="fill" />
                  )}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-hand text-lg text-parchment/85">
                    {tile.platform === "tiktok" ? "clip" : "frame"}
                  </p>
                  <p className="font-display text-base font-semibold text-parchment sm:text-lg">
                    {tile.caption}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}

          {/* CTA tile closes the bento */}
          <Reveal
            delay={300}
            className="col-span-2 lg:col-span-5"
          >
            <div className="t-dark relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] bg-ink p-6 sm:p-8">
              <svg
                className="absolute -right-6 -top-8 h-44 w-44 text-ember/25"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 96 C 30 60, 60 108, 84 66 C 98 42, 104 26, 112 12"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="3 9"
                />
                <circle cx="8" cy="96" r="4" fill="currentColor" />
                <circle cx="112" cy="12" r="5" fill="currentColor" />
              </svg>

              <div className="relative">
                <p className="eyebrow text-parchment/55">On TikTok</p>
                <p className="font-hand mt-4 text-2xl text-ember">see the wild, daily.</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-parchment/80">
                  Short clips from the road, posted as the trips happen. This is where Tangatanga
                  lives between safaris.
                </p>
              </div>

              <div className="relative mt-7">
                <a
                  href={socials[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ember w-fit px-6 py-3 text-sm"
                >
                  <TiktokLogo size={16} weight="fill" />
                  Watch {socials[0].handle}
                  <ArrowUpRight size={15} weight="bold" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
