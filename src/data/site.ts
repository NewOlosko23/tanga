/**
 * Central site configuration for Tanga Trails.
 * Verified contact and address details live here as the single source of truth.
 */

export const site = {
  name: "Tanga Trails",
  /** "Tanga" means "to wander / roam" in Swahili. */
  nameMeaning: "to wander",
  tagline:
    "Personalised safari and wildlife travel across Kenya, planned around the traveler, one trip at a time.",

  /** International digits only, no '+' or spaces, for https://wa.me/ links. */
  whatsappNumber: "254701969194",
  whatsappDisplay: "+254 701 969 194",
  telHref: "tel:+254701969194",

  /** Pre-existing email configured on site; confirm mailbox routing for Tanga Trails before launch. */
  email: "hello@tangatangatrails.co.ke",

  address: "Avenue Building, Floor 3, Ngong Road, Nairobi, Kenya.",
  location: "Avenue Building, Floor 3, Ngong Road, Nairobi, Kenya.",
} as const;

export const navLinks = [
  { label: "Safaris", href: "#safaris" },
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experience" },
  { label: "About", href: "#why" },
] as const;

/** Prefilled opener for standalone WhatsApp CTAs. */
export const defaultWhatsappMessage =
  "Hello Tanga Trails, I would like to enquire about planning a trip.";

/** Builds a https://wa.me/254701969194 deep link from any message. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const socials = [
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@tangatangatrails",
    url: "https://www.tiktok.com/@tangatangatrails",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@tangatangatrails",
    url: "https://www.instagram.com/tangatangatrails",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Tangatanga Trails",
    url: "https://www.facebook.com/tangatangatrails",
  },
] as const;

export type SocialId = (typeof socials)[number]["id"];
