/**
 * Traveler quotes. Swap any entry for a real one in the same shape
 * and the section updates automatically.
 */

export type Testimonial = {
  quote: string;
  name: string;
  trip: string;
  initials: string;
  /** Route tag shown on the card, ties the quote to a real place. */
  place: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We sent a voice note at eleven at night, and by morning there was a plan waiting for us. The Mara gave us lions on day one, and the whole trip felt built just for the two of us.",
    name: "Amara and Josh",
    trip: "Maasai Mara, three days",
    initials: "AJ",
    place: "Maasai Mara",
  },
  {
    quote:
      "Kilimanjaro showed up behind the elephants like it was part of the plan. Nothing felt rushed or templated. We lingered where we wanted to linger.",
    name: "Wanjiku K.",
    trip: "Amboseli day safari",
    initials: "WK",
    place: "Amboseli",
  },
  {
    quote:
      "I wanted bush mornings and beach afternoons, and that is exactly what I got. The whole thing ran over WhatsApp, easy as planning a trip with a friend.",
    name: "Daniel M.",
    trip: "Custom bush and coast journey",
    initials: "DM",
    place: "Bush and Coast",
  },
];
