/**
 * Destination index. Intentionally lighter than the experiences data.
 * Swap images and notes freely as real routes are confirmed.
 */

export type DestinationId =
  | "maasai-mara"
  | "amboseli"
  | "tsavo"
  | "lake-nakuru"
  | "samburu"
  | "nairobi"
  | "diani";

export type Destination = {
  id: DestinationId;
  name: string;
  note: string;
  image: string;
  alt: string;
};

export const destinations: Destination[] = [
  {
    id: "maasai-mara",
    name: "Maasai Mara",
    note: "Open savanna and big-cat country",
    image:
      "https://image.qwenlm.ai/generated-images/65dfd98d-d063-4c50-9d0f-bf0b348e68e0/_result.png",
    alt: "Elephants crossing golden grassland under an acacia tree in the Maasai Mara.",
  },
  {
    id: "amboseli",
    name: "Amboseli",
    note: "Elephants under Kilimanjaro",
    image:
      "https://image.qwenlm.ai/generated-images/ea226289-b0d0-4f2b-9e92-5b369fcbc704/_result.png",
    alt: "Elephants crossing dusty plains with Mount Kilimanjaro rising behind them.",
  },
  {
    id: "tsavo",
    name: "Tsavo",
    note: "Red-earth wilderness, big skies",
    image:
      "https://image.qwenlm.ai/generated-images/79c8eb4e-ac6b-42cc-af24-0e0ae683e02a/_result.png",
    alt: "A lion in the golden grass of a Kenyan national reserve.",
  },
  {
    id: "lake-nakuru",
    name: "Lake Nakuru",
    note: "Flamingos and rhino sanctuary",
    image:
      "https://image.qwenlm.ai/generated-images/4d19f89f-4e7f-4413-897e-b00d88415f19/_result.png",
    alt: "Flamingos gathered on the shallow pink waters of Lake Nakuru.",
  },
  {
    id: "samburu",
    name: "Samburu",
    note: "Northern wildlife along the Ewaso Nyiro",
    image:
      "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png",
    alt: "Giraffes silhouetted against a warm sunset over dry savanna.",
  },
  {
    id: "nairobi",
    name: "Nairobi",
    note: "Wildlife with a city skyline",
    image:
      "https://image.qwenlm.ai/generated-images/d2313b16-f1c8-4b15-96e6-36c8d825495b/_result.png",
    alt: "Travelers on a game drive in an open 4x4 in the Kenyan bush.",
  },
  {
    id: "diani",
    name: "Diani and the Coast",
    note: "White sand after the bush",
    image:
      "https://image.qwenlm.ai/generated-images/d570d453-cccd-48f9-8cfb-2bd272080378/_result.png",
    alt: "White sand and turquoise water at Diani Beach with a traditional dhow sailing nearby.",
  },
];
