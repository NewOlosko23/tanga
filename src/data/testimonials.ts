/**
 * Social proof. No reviews are invented here.
 * When a real traveler quote arrives, replace `featuredTestimonial`
 * with an object and the section renders it automatically.
 */

export type Testimonial = {
  quote: string;
  name: string;
  trip: string;
};

/** Set to a real quote when available, for example:
 *  { quote: "...", name: "Amina", trip: "Maasai Mara, 4 days" }
 */
export const featuredTestimonial: Testimonial | null = null;

/** Factual highlights of the offering, used beside the quote slot. */
export const tripHighlights = [
  "Game drives timed for golden hour",
  "Locally hosted community visits",
  "A direct line to your trip planner",
  "Routes shaped around your dates",
];
