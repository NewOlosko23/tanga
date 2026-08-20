/**
 * Central site configuration for Tangatanga Trails.
 * Every editable business fact lives here so real details can be
 * swapped in later without touching any component code.
 */

export const site = {
  name: "Tangatanga Trails",
  /** "Tangatanga" means "to wander" in Swahili. */
  nameMeaning: "to wander",
  tagline:
    "Safari and wildlife travel across Kenya, planned around the traveler, one trip at a time.",

  // Replace with the real WhatsApp number (digits only, country code first).
  whatsappNumber: "254700000000",
  whatsappDisplay: "+254 700 000 000",

  // Replace with the real inbox once one is set up.
  email: "hello@tangatangatrails.co.ke",

  location: "Nairobi, Kenya",
} as const;

export const navLinks = [
  { label: "Safaris", href: "#safaris" },
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experience" },
  { label: "About", href: "#why" },
] as const;

/** Prefilled opener for the standalone WhatsApp CTA. */
export const defaultWhatsappMessage =
  "Hello Tangatanga Trails, I would like to enquire about planning a safari.";

/** Builds a wa.me deep link from any message. Single source of the number. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const socials = [
  {
    id: "tiktok",
    label: "TikTok",
    // Replace handles with the real accounts.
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
