import {
  FacebookLogo,
  InstagramLogo,
  TiktokLogo,
  WhatsappLogo,
  type Icon,
} from "@phosphor-icons/react";
import { socials, whatsappUrl, defaultWhatsappMessage } from "../data/site";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type Tile = {
  src: string;
  alt: string;
  platform: "tiktok" | "instagram";
  tall?: boolean;
};

const tiles: Tile[] = [
  {
    src: "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png",
    alt: "Giraffes silhouetted against an orange Kenyan sunset.",
    platform: "tiktok",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/4d19f89f-4e7f-4413-897e-b00d88415f19/_result.png",
    alt: "Flamingos on the shallow waters of Lake Nakuru.",
    platform: "instagram",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/56dafb50-e4d7-410b-ae10-1de98d052bb3/_result.png",
    alt: "Hot air balloons over the Maasai Mara at dawn.",
    platform: "tiktok",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/65dfd98d-d063-4c50-9d0f-bf0b348e68e0/_result.png",
    alt: "Elephants walking golden savanna at sunset in the Maasai Mara.",
    platform: "instagram",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/d570d453-cccd-48f9-8cfb-2bd272080378/_result.png",
    alt: "A dhow boat on turquoise water off Diani Beach.",
    platform: "tiktok",
  },
  {
    src: "https://image.qwenlm.ai/generated-images/1b31fed2-4f81-48ec-9d60-16f339bca1b1/_result.png",
    alt: "Maasai community members smiling in traditional dress.",
    platform: "instagram",
  },
];

const platformIcon: Record<Tile["platform"], Icon> = {
  tiktok: TiktokLogo,
  instagram: InstagramLogo,
};

const platformUrl: Record<Tile["platform"], string> = {
  tiktok: socials[0].url,
  instagram: socials[1].url,
};

/**
 * Social as part of the site, not an afterthought: lightweight
 * thumbnails that link out, plus the four places to follow along.
 */
export default function SocialSection() {
  return (
    <section id="social" className="relative bg-parchment-deep py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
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
              <p className="text-body mt-5 text-soft-ink">See where the road leads next.</p>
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
                      className="flex items-center gap-2.5 rounded-full border border-sand-line bg-paper py-2 pl-3 pr-4.5 transition-[border-color,background-color] duration-200 ease-out hover:border-moss hover:bg-parchment"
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
                  className="flex items-center gap-2.5 rounded-full border border-sand-line bg-paper py-2 pl-3 pr-4.5 transition-[border-color,background-color] duration-200 ease-out hover:border-moss hover:bg-parchment"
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
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((tile, i) => {
            const IconComp = platformIcon[tile.platform];
            return (
              <Reveal key={tile.src} delay={i * 60}>
                <a
                  href={platformUrl[tile.platform]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="img-zoom group relative block overflow-hidden rounded-[18px] bg-ink"
                  aria-label={`Watch more on ${tile.platform === "tiktok" ? "TikTok" : "Instagram"}: ${tile.alt}`}
                >
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    className={`w-full object-cover ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-square"}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100" />
                  <span className="absolute left-3 top-3 flex size-8 items-center justify-center rounded-full bg-ink/70 text-parchment">
                    <IconComp size={15} weight="fill" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
