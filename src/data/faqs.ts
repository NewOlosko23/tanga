export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    id: "planning-process",
    question: "How does planning a safari with Tangatanga Trails work?",
    answer:
      "Every trip starts with a direct conversation rather than a fixed template. Share your preferred dates, destinations, group size, and interests through our enquiry form or straight on WhatsApp, and we structure options around your request so you can refine the route until it feels right.",
  },
  {
    id: "flexible-dates",
    question: "Do I need set travel dates or a destination before reaching out?",
    answer:
      "Not at all. In the enquiry form you can mark your dates as flexible or choose 'Not sure yet, surprise us.' Based on when you want to travel, we will recommend the best seasons, parks, and pace for your journey.",
  },
  {
    id: "safari-experiences",
    question: "What kinds of safari experiences do you arrange?",
    answer:
      "We organize four main ways to explore Kenya: full-day or multi-day Big Five Game Drives, 2-to-4-hour Sunrise and Sunset golden-hour safaris, respectful half-day Cultural and Community Visits hosted on the community's own terms, and fully Custom Safaris built around your stops.",
  },
  {
    id: "destinations-combine",
    question: "Which Kenyan destinations can we visit, and can we combine parks?",
    answer:
      "You can anchor a trip around the Maasai Mara, Amboseli, Tsavo, Lake Nakuru, Samburu, Nairobi, or Diani and the Coast—or mix several into one connected journey, such as pairing morning game drives in the bush with quiet afternoons on the coast.",
  },
  {
    id: "group-size",
    question: "What group sizes do you cater to?",
    answer:
      "We keep groups small by design so the bush stays quiet and unhurried. Whether you are traveling solo, as a couple, with family, or in a private group of up to 16 travelers, every trip is planned around your exact group.",
  },
  {
    id: "who-you-talk-to",
    question: "Who will I be speaking with when I send an enquiry?",
    answer:
      "You talk directly to the Tangatanga Trails team in Nairobi, Kenya—the same people who actually plan and run your safari on the ground. There are no call centers or automated handoffs, and you can reach us over WhatsApp or email at hello@tangatangatrails.co.ke.",
  },
  {
    id: "special-requests",
    question: "Can you plan around photography, birding, or special occasions?",
    answer:
      "Yes. Whether it is a birthday, a proposal in the bush, golden-hour wildlife photography, or slower birding routes, let us know in your enquiry notes and we will shape the timing, locations, and guides around what matters most to you.",
  },
];
