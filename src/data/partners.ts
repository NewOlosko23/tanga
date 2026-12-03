export type PartnerLogo = {
  id: string;
  name: string;
  logo: string;
  /** Normalizes optical size across wide wordmarks and square/padded emblems */
  fit: "wide" | "emblem" | "padded";
};

/**
 * Official Kenyan tourism, wildlife conservation, and regulatory bodies
 * displayed in the Trusted By marquee directly below the hero.
 */
export const partners: PartnerLogo[] = [
  {
    id: "tra",
    name: "Tourism Regulatory Authority (TRA)",
    logo: "/assets/aistudio/tra_6327d01f.jpg",
    fit: "wide",
  },
  {
    id: "ministry-of-tourism",
    name: "Ministry of Tourism & Wildlife",
    logo: "/assets/aistudio/ministyr_of_tourism_55eacea9.jpg",
    fit: "wide",
  },
  {
    id: "ktb",
    name: "Kenya Tourism Board",
    logo: "/assets/aistudio/tourism_board_b32751ad.jpg",
    fit: "emblem",
  },
  {
    id: "magical-kenya",
    name: "Magical Kenya",
    logo: "/assets/aistudio/Magical_Kenya_Logo_Wikimania_Nairobi_partner_625fd482.jpeg",
    fit: "padded",
  },
  {
    id: "kws",
    name: "Kenya Wildlife Service",
    logo: "/assets/aistudio/kws_ddc6e014.png",
    fit: "emblem",
  },
  {
    id: "kato",
    name: "Kenya Association of Tour Operators (KATO)",
    logo: "/assets/kato_logo.svg",
    fit: "wide",
  },
];
