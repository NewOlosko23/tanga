/**
 * Featured experiences (trip products).
 * Data-driven so real packages, durations, and photography can be
 * dropped in later without touching the components.
 */

export type ExperienceId = "big-five" | "golden-hour" | "culture" | "custom";

export type Experience = {
  id: ExperienceId;
  name: string;
  description: string;
  duration: string;
  image: string;
  alt: string;
};

export const experiences: Experience[] = [
  {
    id: "big-five",
    name: "Big Five Game Drives",
    description:
      "Reserve game drives across Kenya's storied parks, from the Mara to Tsavo, with guides who know where to look.",
    duration: "Full day or multi-day",
    image:
      "https://image.qwenlm.ai/generated-images/79c8eb4e-ac6b-42cc-af24-0e0ae683e02a/_result.png",
    alt: "A lioness resting in tall golden savanna grass in Kenya, late afternoon light.",
  },
  {
    id: "golden-hour",
    name: "Sunrise and Sunset Safaris",
    description:
      "Golden-hour drives timed for the best light and the quietest bush, when the wild is most awake.",
    duration: "2 to 4 hours",
    image:
      "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png",
    alt: "Two giraffes silhouetted against a deep orange African sunset with an acacia tree.",
  },
  {
    id: "culture",
    name: "Cultural and Community Visits",
    description:
      "Respectful, locally hosted visits to villages and community conservancies, on the community's own terms.",
    duration: "Half day",
    image:
      "https://image.qwenlm.ai/generated-images/1b31fed2-4f81-48ec-9d60-16f339bca1b1/_result.png",
    alt: "Maasai community members in traditional red shuka robes smiling near their village in rural Kenya.",
  },
  {
    id: "custom",
    name: "Custom Safari",
    description:
      "Your route, your pace, your stops. We shape the whole journey around the people traveling.",
    duration: "You set the pace",
    image:
      "https://image.qwenlm.ai/generated-images/d2313b16-f1c8-4b15-96e6-36c8d825495b/_result.png",
    alt: "Travelers in an open-top 4x4 raising binoculars while a guide points toward wildlife in the Kenyan bush.",
  },
];
