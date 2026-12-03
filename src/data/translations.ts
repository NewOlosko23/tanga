import type { LanguageCode } from "../utils/i18n";

export type TranslationBundle = {
  site: {
    tagline: string;
    nameMeaningNote: string;
    defaultWhatsappMessage: string;
  };
  nav: {
    links: {
      safaris: string;
      destinations: string;
      experiences: string;
      about: string;
    };
    planSafari: string;
    backToTopAria: string;
    openMenu: string;
    closeMenu: string;
    drawerEyebrow: string;
    chatWhatsApp: string;
    languageLabel: string;
    languageSelectAria: string;
    callAria: string;
  };
  hero: {
    line1: string;
    line2Prefix: string;
    line2Accent: string;
    line2Suffix: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    scrollCueAria: string;
    imageAlt: string;
  };
  trustedBy: {
    label: string;
    listAria: string;
  };
  intro: {
    title: string;
    p1: string;
    p2: string;
    facts: { label: string; note: string }[];
    imageAlt: string;
    welcomeSub: string;
  };
  experiencesSection: {
    title: string;
    subtitle: string;
    footerPrompt: string;
    footerLink: string;
    cardAriaSuffix: string;
    items: Record<
      "big-five" | "golden-hour" | "culture" | "custom",
      { name: string; description: string; duration: string; alt: string }
    >;
  };
  destinationsSection: {
    title: string;
    subtitle: string;
    listAria: string;
    selectedPrefix: string;
    selectedSuffix: string;
    defaultHint: string;
    planAround: string;
    items: Record<
      "maasai-mara" | "amboseli" | "tsavo" | "lake-nakuru" | "samburu" | "nairobi" | "diani",
      { name: string; note: string; description: string; alt: string }
    >;
  };
  destinationCta: {
    title: string;
    copy: string;
    button: string;
  };
  why: {
    title: string;
    subtitle: string;
    pillars: { title: string; copy: string }[];
  };
  story: {
    note: string;
    prefix: string;
    accent: string;
    suffix: string;
    cta: string;
    imageAlt: string;
  };
  journey: {
    title: string;
    hint: string;
    listAria: string;
    activeLabel: string;
    doneLabel: string;
    nextLabel: string;
    cta: string;
    steps: { number: string; title: string; copy: string; detail: string; note: string }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    footerPrompt: string;
    footerLink: string;
    items: { quote: string; name: string; trip: string; initials: string; place: string }[];
  };
  faqs: {
    title: string;
    subtitle: string;
    boxTitle: string;
    boxCopy: string;
    contactUs: string;
    callLabel: string;
    whatsappLabel: string;
    items: { id: string; question: string; answer: string }[];
  };
  enquiry: {
    title: string;
    subtitle: string;
    skipTitle: string;
    skipCopy: string;
    whatsappPrefix: string;
    callPrefix: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    phoneLabel: string;
    phoneError: string;
    phoneInvalidError: string;
    emailLabel: string;
    emailOptional: string;
    emailPlaceholder: string;
    emailError: string;
    destinationLabel: string;
    destinationEmptyOption: string;
    tripTypeLegend: string;
    tripTypes: Record<"day" | "multi" | "custom", string>;
    datesLabel: string;
    flexibleLabel: string;
    dateFromSr: string;
    dateToSr: string;
    dateOrderError: string;
    flexibleHint: string;
    groupLabel: string;
    decreaseGroup: string;
    increaseGroup: string;
    travelerSingular: string;
    travelerPlural: string;
    notesLabel: string;
    notesOptional: string;
    notesPlaceholder: string;
    submitButton: string;
    defaultStatus: string;
    errorStatus: string;
    successStatus: string;
    openWhatsappDirectly: string;
    experienceSelectedLabel: string;
    clearExperienceAria: string;
    emailLink: string;
    mailSubjectPrefix: string;
    mailWebsiteFallback: string;
    compiledIntro: string;
    compiledName: string;
    compiledPhone: string;
    compiledEmail: string;
    compiledDest: string;
    compiledDestFallback: string;
    compiledDates: string;
    compiledDatesFlexible: string;
    compiledDatesTbc: string;
    compiledDatesTo: string;
    compiledGroup: string;
    compiledType: string;
    compiledNotes: string;
    compiledNotesNone: string;
    compiledClosing: string;
  };
  footer: {
    ctaPrefix: string;
    ctaAccent: string;
    ctaSuffix: string;
    ctaCopy: string;
    whatsappButton: string;
    planButton: string;
    exploreHeading: string;
    destinationsHeading: string;
    contactHeading: string;
    whatsappLabel: string;
    copyrightSuffix: string;
    backToTop: string;
  };
  stickyWa: {
    planButton: string;
    whatsappAria: string;
  };
};

export const translations: Record<LanguageCode, TranslationBundle> = {
  en: {
    site: {
      tagline:
        "Safari and wildlife travel across Kenya, planned around the traveler, one trip at a time.",
      nameMeaningNote: "tanga: to wander.",
      defaultWhatsappMessage:
        "Hello Tanga Trails, I would like to enquire about planning a safari.",
    },
    nav: {
      links: {
        safaris: "Safaris",
        destinations: "Destinations",
        experiences: "Experiences",
        about: "About",
      },
      planSafari: "Plan My Safari",
      backToTopAria: "Tanga Trails, back to top",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      drawerEyebrow: "Wander with us",
      chatWhatsApp: "Chat on WhatsApp",
      languageLabel: "Language",
      languageSelectAria: "Select language",
      callAria: "Call +254 701 969 194",
    },
    hero: {
      line1: "Born to wander.",
      line2Prefix: "Built for the ",
      line2Accent: "wild",
      line2Suffix: ".",
      subtitle:
        "Personalised safari and wildlife travel across Kenya, planned around your dates, pace, and interests.",
      primaryCta: "Plan My Safari",
      secondaryCta: "See Our Experiences",
      scrollCue: "Wander on",
      scrollCueAria: "Scroll to the Tanga Trails experience",
      imageAlt:
        "Elephants crossing golden savanna under a lone acacia tree at sunset in the Maasai Mara, Kenya.",
    },
    trustedBy: {
      label: "Trusted by",
      listAria: "Trusted Kenyan tourism and conservation partners",
    },
    intro: {
      title: "Wild Kenya, planned around the traveler.",
      p1: "Tanga Trails is a Kenya-based safari and wildlife travel operator. We plan game drives, golden-hour safaris, and cultural visits around your dates, your interests, and your pace, then look after the details so you can stay in the moment.",
      p2: "No fixed templates, no rush. Just the wild, arranged thoughtfully, one trip at a time.",
      facts: [
        { label: "Based in Kenya", note: "planned from the source" },
        { label: "Small groups by design", note: "the bush stays quiet" },
        { label: "WhatsApp-first planning", note: "talk to a person, not a form" },
      ],
      imageAlt:
        "An open-roof safari Land Cruiser driving a red dirt road through golden Kenyan bushland.",
      welcomeSub: "You are welcome here.",
    },
    experiencesSection: {
      title: "Where will your next adventure take you?",
      subtitle:
        "Four ways to wander. Each one shaped around the people traveling, not the other way around.",
      footerPrompt:
        "Something else in mind? Every route below starts as a conversation, and custom is our favorite word.",
      footerLink: "Tell us your idea",
      cardAriaSuffix: "Start an enquiry for this safari.",
      items: {
        "big-five": {
          name: "Big Five Game Drives",
          description:
            "Reserve game drives across Kenya's storied parks, from the Mara to Tsavo, with guides who know where to look.",
          duration: "Full day or multi-day",
          alt: "A lioness resting in tall golden savanna grass in Kenya, late afternoon light.",
        },
        "golden-hour": {
          name: "Sunrise and Sunset Safaris",
          description:
            "Golden-hour drives timed for the best light and the quietest bush, when the wild is most awake.",
          duration: "2 to 4 hours",
          alt: "Two giraffes silhouetted against a deep orange African sunset with an acacia tree.",
        },
        culture: {
          name: "Cultural and Community Visits",
          description:
            "Respectful, locally hosted visits to villages and community conservancies, on the community's own terms.",
          duration: "Half day",
          alt: "Maasai community members in traditional red shuka robes smiling near their village in rural Kenya.",
        },
        custom: {
          name: "Custom Safari",
          description:
            "Your route, your pace, your stops. We shape the whole journey around the people traveling.",
          duration: "You set the pace",
          alt: "Travelers in an open-top 4x4 raising binoculars while a guide points toward wildlife in the Kenyan bush.",
        },
      },
    },
    destinationsSection: {
      title: "Kenya has more than one story to tell.",
      subtitle:
        "Seven places on our map. Scroll through the trail or pick a starting point and we will shape the route together.",
      listAria: "Kenyan destinations",
      selectedPrefix: "",
      selectedSuffix: "is added to your enquiry below.",
      defaultHint: "Keep scrolling to move along the trail, or pick any stop to jump straight there.",
      planAround: "Plan around",
      items: {
        "maasai-mara": {
          name: "Maasai Mara",
          note: "Open savanna and big-cat country",
          description: "Golden grasslands, resident prides, and unhurried dawn-to-dusk game drives.",
          alt: "Elephants crossing golden grassland under an acacia tree in the Maasai Mara.",
        },
        amboseli: {
          name: "Amboseli",
          note: "Elephants under Kilimanjaro",
          description: "Wide plains and free-ranging elephant herds set beneath Africa's highest peak.",
          alt: "Elephants crossing dusty plains with Mount Kilimanjaro rising behind them.",
        },
        tsavo: {
          name: "Tsavo",
          note: "Red-earth wilderness, big skies",
          description: "Vast untamed bushland built for quiet wildlife watching away from crowds.",
          alt: "A lion in the golden grass of a Kenyan national reserve.",
        },
        "lake-nakuru": {
          name: "Lake Nakuru",
          note: "Flamingos and rhino sanctuary",
          description: "Shorelines lined with flamingos alongside protected black and white rhino habitat.",
          alt: "Flamingos gathered on the shallow pink waters of Lake Nakuru.",
        },
        samburu: {
          name: "Samburu",
          note: "Northern wildlife along the Ewaso Nyiro",
          description: "Dry-country reserve shaped by riverine palms and golden-hour vistas.",
          alt: "Giraffes silhouetted against a warm sunset over dry savanna.",
        },
        nairobi: {
          name: "Nairobi",
          note: "Wildlife with a city skyline",
          description: "Open-top game drives just minutes from the capital, ideal for shorter stays or trip openers.",
          alt: "Travelers on a game drive in an open 4x4 in the Kenyan bush.",
        },
        diani: {
          name: "Diani and the Coast",
          note: "White sand after the bush",
          description: "Turquoise Indian Ocean waters and quiet beaches paired effortlessly with a bush safari.",
          alt: "White sand and turquoise water at Diani Beach with a traditional dhow sailing nearby.",
        },
      },
    },
    destinationCta: {
      title: "Already have a destination in mind?",
      copy: "Tell us where you want to go. We will help you work out the details.",
      button: "Plan Your Safari",
    },
    why: {
      title: "Travel that feels looked after.",
      subtitle:
        "We are a small operation on purpose. Every enquiry lands with the people who will actually plan and run your safari.",
      pillars: [
        {
          title: "Thoughtful Planning",
          copy: "Trips organized around the experience you want, not a fixed itinerary template.",
        },
        {
          title: "Local Knowledge",
          copy: "Practical, current understanding of routes, parks, and conditions on the ground.",
        },
        {
          title: "Flexible Experiences",
          copy: "Shaped around your dates, your interests, and your group size.",
        },
        {
          title: "Direct Communication",
          copy: "You talk to Tanga Trails directly, from first question to final confirmation.",
        },
      ],
    },
    story: {
      note: "dawn over the Mara.",
      prefix: "The best memories are made ",
      accent: "out there",
      suffix: ".",
      cta: "Start Planning",
      imageAlt: "Hot air balloons drifting over the misty Maasai Mara at dawn.",
    },
    journey: {
      title: "From first idea to open road.",
      hint: "Select any stage or scroll to step through the journey",
      listAria: "Safari planning steps",
      activeLabel: "Active",
      doneLabel: "Done",
      nextLabel: "Next",
      cta: "Start with step one",
      steps: [
        {
          number: "01",
          title: "Tell Us What You Want",
          copy: "Dates, destinations, group size, interests. A few lines on WhatsApp is enough to begin.",
          detail: "Even rough dates or a single park idea give us enough to start sketching.",
          note: "step one · start the chat",
        },
        {
          number: "02",
          title: "Shape the Trip",
          copy: "Your safari gets structured around the request, with options you can push back on.",
          detail:
            "We swap lodges, shift drive times, or combine bush and coast until the pacing fits.",
          note: "step two · tune the route",
        },
        {
          number: "03",
          title: "Confirm Your Journey",
          copy: "Review the details, ask the last questions, and confirm when it feels right.",
          detail: "Clear routing, guide contacts, and park timing locked in directly with our team.",
          note: "step three · lock it in",
        },
        {
          number: "04",
          title: "Go Explore",
          copy: "Travel, and make the memories. The road does the rest.",
          detail: "Your guide meets you ready for early light, unhurried drives, and open savanna.",
          note: "step four · wheels rolling",
        },
      ],
    },
    testimonials: {
      title: "Word from the road.",
      subtitle: "Travelers who wandered with Tanga Trails, in their own words.",
      footerPrompt: "Want yours here next?",
      footerLink: "Start with a conversation",
      items: [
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
      ],
    },
    faqs: {
      title: "Questions from the trail.",
      subtitle:
        "Everything you need to know about how Tanga Trails plans Kenyan safaris, from flexible dates to small-group game drives.",
      boxTitle: "Still wondering about a route?",
      boxCopy: "Ask us directly before filling anything out. Real people in Nairobi, zero pressure.",
      contactUs: "Contact Us",
      callLabel: "Call",
      whatsappLabel: "WhatsApp",
      items: [
        {
          id: "planning-process",
          question: "How does planning a safari with Tanga Trails work?",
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
            "You talk directly to our team at Avenue Building, Floor 3, Ngong Road, Nairobi, Kenya—the same people who plan and run your safari on the ground. Reach us anytime on WhatsApp or call +254 701 969 194.",
        },
        {
          id: "special-requests",
          question: "Can you plan around photography, birding, or special occasions?",
          answer:
            "Yes. Whether it is a birthday, a proposal in the bush, golden-hour wildlife photography, or slower birding routes, let us know in your enquiry notes and we will shape the timing, locations, and guides around what matters most to you.",
        },
      ],
    },
    enquiry: {
      title: "Your safari starts with a conversation.",
      subtitle:
        "Tell us where you want to go, when, and what you want to experience. Your answers open straight into a WhatsApp chat with our team.",
      skipTitle: "Prefer to skip the form?",
      skipCopy: "Message or call us first, no commitment. You talk to our Nairobi team directly.",
      whatsappPrefix: "WhatsApp",
      callPrefix: "Call",
      nameLabel: "Full name",
      namePlaceholder: "Amina Wanjiru",
      nameError: "Please enter your full name (at least 2 characters).",
      phoneLabel: "Phone / WhatsApp number",
      phoneError: "Add a WhatsApp or phone number so we can reply.",
      phoneInvalidError: "Enter a valid phone number with country or local digits (7–15 digits).",
      emailLabel: "Email address",
      emailOptional: "(optional)",
      emailPlaceholder: "amina@example.com",
      emailError: "Enter a valid email address or leave this field blank.",
      destinationLabel: "Preferred destination",
      destinationEmptyOption: "Not sure yet, surprise us",
      tripTypeLegend: "Trip type",
      tripTypes: {
        day: "Day safari",
        multi: "Multi-day",
        custom: "Custom",
      },
      datesLabel: "Travel dates",
      flexibleLabel: "My dates are flexible",
      dateFromSr: "Travel dates, from",
      dateToSr: "Travel dates, to",
      dateOrderError: "Return date must be on or after your departure date.",
      flexibleHint: "No problem. We will suggest the best season for your route.",
      groupLabel: "Group size",
      decreaseGroup: "Decrease group size",
      increaseGroup: "Increase group size",
      travelerSingular: "traveler",
      travelerPlural: "travelers",
      notesLabel: "Anything else?",
      notesOptional: "(optional)",
      notesPlaceholder:
        "Birthdays, photography, birding, a proposal in the bush. We have heard it all and love it all.",
      submitButton: "Send via WhatsApp",
      defaultStatus: "Opens WhatsApp (+254 701 969 194) with your details already filled in.",
      errorStatus: "Please check the highlighted fields above before sending.",
      successStatus:
        "Handing off to WhatsApp (+254 701 969 194) with your pre-filled enquiry. Review and tap Send inside WhatsApp to finish.",
      openWhatsappDirectly: "Open WhatsApp directly",
      experienceSelectedLabel: "Focused experience",
      clearExperienceAria: "Clear selected experience",
      emailLink: "Or email us instead",
      mailSubjectPrefix: "Safari enquiry from",
      mailWebsiteFallback: "the website",
      compiledIntro: "Hello Tanga Trails,\n\nI would like to enquire about planning a trip.",
      compiledName: "Name",
      compiledPhone: "Contact",
      compiledEmail: "Email",
      compiledDest: "Preferred destination",
      compiledDestFallback: "Not sure yet",
      compiledDates: "Travel dates",
      compiledDatesFlexible: "Flexible (suggest the best season)",
      compiledDatesTbc: "to be confirmed",
      compiledDatesTo: "to",
      compiledGroup: "Number of travellers",
      compiledType: "Trip type",
      compiledNotes: "Additional requirements",
      compiledNotesNone: "None specified",
      compiledClosing: "Please get in touch to discuss the arrangements.",
    },
    footer: {
      ctaPrefix: "Prefer to talk it ",
      ctaAccent: "through",
      ctaSuffix: "?",
      ctaCopy:
        "Send a message and the conversation starts there. No waiting on hold, no talking to strangers. Just you, Tanga Trails, and the open road.",
      whatsappButton: "WhatsApp Tanga Trails",
      planButton: "Plan My Safari",
      exploreHeading: "Explore",
      destinationsHeading: "Destinations",
      contactHeading: "Contact",
      whatsappLabel: "(WhatsApp)",
      copyrightSuffix: "All roads lead somewhere.",
      backToTop: "Back to top",
    },
    stickyWa: {
      planButton: "Plan My Safari",
      whatsappAria: "Chat with Tanga Trails on WhatsApp",
    },
  },

  fr: {
    site: {
      tagline:
        "Safaris et voyages nature au Kenya, conçus autour du voyageur, un itinéraire à la fois.",
      nameMeaningNote: "tanga : vagabonder.",
      defaultWhatsappMessage:
        "Bonjour Tanga Trails, je souhaite me renseigner pour organiser un safari.",
    },
    nav: {
      links: {
        safaris: "Safaris",
        destinations: "Destinations",
        experiences: "Expériences",
        about: "À propos",
      },
      planSafari: "Planifier mon safari",
      backToTopAria: "Tanga Trails, retour en haut",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      drawerEyebrow: "Voyagez avec nous",
      chatWhatsApp: "Écrire sur WhatsApp",
      languageLabel: "Langue",
      languageSelectAria: "Choisir la langue",
      callAria: "Appeler le +254 701 969 194",
    },
    hero: {
      line1: "Né pour vagabonder.",
      line2Prefix: "Pensé pour la ",
      line2Accent: "vie sauvage",
      line2Suffix: ".",
      subtitle:
        "Safaris et découvertes au Kenya, organisés autour de vous, un voyage à la fois.",
      primaryCta: "Planifier mon safari",
      secondaryCta: "Voir nos expériences",
      scrollCue: "Continuer",
      scrollCueAria: "Descendre vers l'expérience Tanga Trails",
      imageAlt:
        "Éléphants traversant la savane dorée sous un acacia au coucher du soleil dans le Maasai Mara, au Kenya.",
    },
    trustedBy: {
      label: "Reconnus par",
      listAria: "Institutions partenaires du tourisme et de la conservation au Kenya",
    },
    intro: {
      title: "Le Kenya sauvage, pensé autour du voyageur.",
      p1: "Tanga Trails est une agence de safari basée au Kenya. Nous organisons des safaris en 4x4, des sorties à l'heure dorée et des rencontres culturelles selon vos dates, vos envies et votre rythme, puis nous veillons à chaque détail.",
      p2: "Aucun modèle figé, aucune précipitation. Simplement la nature, préparée avec soin, un voyage à la fois.",
      facts: [
        { label: "Basés au Kenya", note: "planifié directement sur place" },
        { label: "Petits groupes", note: "la brousse reste paisible" },
        { label: "Échange sur WhatsApp", note: "parlez à une personne, pas à un robot" },
      ],
      imageAlt:
        "Un Land Cruiser de safari à toit ouvert roulant sur une piste rouge au cœur de la savane kényane.",
      welcomeSub: "Vous êtes les bienvenus ici.",
    },
    experiencesSection: {
      title: "Où vous mènera votre prochaine aventure ?",
      subtitle:
        "Quatre façons d'explorer le Kenya, chacune façonnée autour des voyageurs et jamais l'inverse.",
      footerPrompt:
        "Une autre envie en tête ? Chaque itinéraire commence par une discussion, et le sur-mesure est notre spécialité.",
      footerLink: "Partagez votre idée",
      cardAriaSuffix: "Démarrer une demande pour ce safari.",
      items: {
        "big-five": {
          name: "Safaris Big Five",
          description:
            "Des excursions dans les réserves mythiques du Kenya, du Mara à Tsavo, avec des guides qui savent où observer la faune.",
          duration: "Journée ou séjour",
          alt: "Une lionne se reposant dans les hautes herbes dorées du Kenya en fin d'après-midi.",
        },
        "golden-hour": {
          name: "Safaris aube et crépuscule",
          description:
            "Des sorties à l'heure dorée choisies pour la plus belle lumière et le calme de la savane quand la faune s'éveille.",
          duration: "2 à 4 heures",
          alt: "Deux girafes en silhouette devant un coucher de soleil orange et un acacia.",
        },
        culture: {
          name: "Rencontres culturelles",
          description:
            "Des visites respectueuses et accueillies localement dans les villages et réserves communautaires.",
          duration: "Demi-journée",
          alt: "Membres de la communauté Maasai en shuka rouge traditionnel souriant près de leur village au Kenya.",
        },
        custom: {
          name: "Safari sur mesure",
          description:
            "Votre itinéraire, votre rythme, vos étapes. Nous construisons tout le voyage autour de vous.",
          duration: "À votre rythme",
          alt: "Des voyageurs en 4x4 ouvert levant leurs jumelles tandis qu'un guide montre la faune.",
        },
      },
    },
    destinationsSection: {
      title: "Le Kenya a plus d'une histoire à raconter.",
      subtitle:
        "Sept étapes sur notre carte. Faites défiler la piste ou choisissez un point de départ pour façonner votre circuit.",
      listAria: "Destinations au Kenya",
      selectedPrefix: "",
      selectedSuffix: "a été ajouté à votre demande ci-dessous.",
      defaultHint: "Continuez à défiler pour suivre la piste ou choisissez une étape.",
      planAround: "Organiser autour de",
      items: {
        "maasai-mara": {
          name: "Maasai Mara",
          note: "Grande savane et terre des félins",
          description: "Plaines dorées, lions résidents et safaris paisibles du lever au coucher du soleil.",
          alt: "Éléphants traversant les plaines dorées sous un acacia dans le Maasai Mara.",
        },
        amboseli: {
          name: "Amboseli",
          note: "Les éléphants face au Kilimandjaro",
          description: "Vastes plaines et grands troupeaux d'éléphants face au sommet du Kilimandjaro.",
          alt: "Éléphants marchant dans la plaine avec le mont Kilimandjaro en arrière-plan.",
        },
        tsavo: {
          name: "Tsavo",
          note: "Terres rouges et vastes horizons",
          description: "Grands espaces sauvages propices à une observation tranquille loin des foules.",
          alt: "Un lion dans les herbes dorées d'une réserve nationale du Kenya.",
        },
        "lake-nakuru": {
          name: "Lac Nakuru",
          note: "Flamants roses et sanctuaire de rhinocéros",
          description: "Rives bordées de flamants roses et sanctuaire protégé pour rhinocéros noirs et blancs.",
          alt: "Flamants roses rassemblés sur les eaux peu profondes du lac Nakuru.",
        },
        samburu: {
          name: "Samburu",
          note: "Faune du nord le long de l'Ewaso Nyiro",
          description: "Réserve du nord façonnée par les palmiers riverains et les lumières dorées du soir.",
          alt: "Girafes en silhouette devant un coucher de soleil chaud sur la savane.",
        },
        nairobi: {
          name: "Nairobi",
          note: "Faune sauvage face à l'horizon urbain",
          description: "Safaris en 4x4 ouvert à quelques minutes de la capitale, parfaits en court séjour.",
          alt: "Voyageurs en safari en 4x4 ouvert dans la brousse kényane.",
        },
        diani: {
          name: "Diani et la Côte",
          note: "Sable blanc après la savane",
          description: "Eaux turquoise de l'océan Indien et plages calmes après les jours en savane.",
          alt: "Sable blanc et eau turquoise à Diani Beach avec un boutre traditionnel au large.",
        },
      },
    },
    destinationCta: {
      title: "Vous avez déjà une destination en tête ?",
      copy: "Dites-nous où vous souhaitez aller. Nous vous aiderons à en dessiner chaque détail.",
      button: "Planifier votre safari",
    },
    why: {
      title: "Un voyage où l'on veille sur vous.",
      subtitle:
        "Nous restons volontairement une petite équipe. Chaque demande arrive directement aux personnes qui préparent et mènent votre safari.",
      pillars: [
        {
          title: "Préparation attentive",
          copy: "Des séjours bâtis autour de l'expérience souhaitée, jamais selon un catalogue figé.",
        },
        {
          title: "Connaissance locale",
          copy: "Une maîtrise concrète des pistes, des parcs et des conditions réelles sur le terrain.",
        },
        {
          title: "Voyages flexibles",
          copy: "Adaptés à vos dates, à vos centres d'intérêt et à la taille de votre groupe.",
        },
        {
          title: "Contact direct",
          copy: "Vous échangez directement avec Tanga Trails, du premier message à la confirmation.",
        },
      ],
    },
    story: {
      note: "l'aube sur le Mara.",
      prefix: "Les plus beaux souvenirs naissent ",
      accent: "là-bas",
      suffix: ".",
      cta: "Commencer à planifier",
      imageAlt: "Montgolfières dérivant dans la brume matinale au-dessus du Maasai Mara.",
    },
    journey: {
      title: "De la première idée à la piste.",
      hint: "Sélectionnez une étape ou faites défiler le parcours",
      listAria: "Étapes de planification du safari",
      activeLabel: "En cours",
      doneLabel: "Fait",
      nextLabel: "Suivant",
      cta: "Commencer par l'étape 1",
      steps: [
        {
          number: "01",
          title: "Dites-nous vos envies",
          copy: "Dates, parcs, nombre de voyageurs, intérêts. Quelques lignes sur WhatsApp suffisent.",
          detail: "Même des dates approximatives ou l'idée d'un seul parc suffisent pour ébaucher le voyage.",
          note: "étape une · ouvrir la discussion",
        },
        {
          number: "02",
          title: "Façonner le circuit",
          copy: "Votre safari prend forme selon vos souhaits, avec des options faciles à ajuster.",
          detail:
            "Nous ajustons lodges, horaires de piste ou étapes entre brousse et océan selon votre rythme.",
          note: "étape deux · affiner l'itinéraire",
        },
        {
          number: "03",
          title: "Confirmer le départ",
          copy: "Vérifiez chaque détail, posez vos dernières questions et validez quand tout vous convient.",
          detail: "Itinéraire clair, contacts des guides et horaires confirmés directement avec notre équipe.",
          note: "étape trois · tout valider",
        },
        {
          number: "04",
          title: "Partir explorer",
          copy: "Voyagez et profitez pleinement. La route fait le reste.",
          detail: "Votre guide vous retrouve prêt pour les premières lueurs et des pistes sans hâte.",
          note: "étape quatre · en route",
        },
      ],
    },
    testimonials: {
      title: "Échos de la piste.",
      subtitle: "Des voyageurs partis avec Tanga Trails, raconté avec leurs propres mots.",
      footerPrompt: "Envie de vivre le vôtre ?",
      footerLink: "Commencer par une discussion",
      items: [
        {
          quote:
            "Nous avons envoyé un message vocal à 23 heures, et le lendemain matin un itinéraire nous attendait. Le Mara nous a offert des lions dès le premier jour.",
          name: "Amara et Josh",
          trip: "Maasai Mara, trois jours",
          initials: "AJ",
          place: "Maasai Mara",
        },
        {
          quote:
            "Le Kilimandjaro s'est dévoilé derrière les éléphants comme par magie. Rien n'était pressé ni standardisé. Nous sommes restés où nous voulions.",
          name: "Wanjiku K.",
          trip: "Safari d'une journée à Amboseli",
          initials: "WK",
          place: "Amboseli",
        },
        {
          quote:
            "Je voulais la savane le matin et l'océan l'après-midi, et c'est exactement ce que j'ai vécu. Tout s'est organisé sur WhatsApp aussi simplement qu'entre amis.",
          name: "Daniel M.",
          trip: "Circuit sur mesure brousse et côte",
          initials: "DM",
          place: "Brousse et Côte",
        },
      ],
    },
    faqs: {
      title: "Questions sur la piste.",
      subtitle:
        "Tout ce qu'il faut savoir sur la manière dont Tanga Trails conçoit vos safaris au Kenya.",
      boxTitle: "Une question sur un itinéraire ?",
      boxCopy: "Écrivez-nous avant même de remplir le formulaire. Une vraie équipe à Nairobi, sans pression.",
      contactUs: "Contactez-nous",
      callLabel: "Appeler",
      whatsappLabel: "WhatsApp",
      items: [
        {
          id: "planning-process",
          question: "Comment se déroule la préparation d'un safari avec Tanga Trails ?",
          answer:
            "Chaque voyage commence par une discussion directe plutôt que par un circuit tout fait. Partagez vos dates, envies et taille de groupe via le formulaire ou WhatsApp, et nous préparons des propositions sur mesure à affiner ensemble.",
        },
        {
          id: "flexible-dates",
          question: "Faut-il déjà avoir des dates ou une destination précises avant de vous contacter ?",
          answer:
            "Pas du tout. Vous pouvez indiquer que vos dates sont flexibles ou choisir « Pas encore sûr, surprenez-nous ». Nous vous conseillerons la meilleure saison et les parcs adaptés.",
        },
        {
          id: "safari-experiences",
          question: "Quels types d'expériences safari organisez-vous ?",
          answer:
            "Nous proposons quatre grands formats : safaris Big Five à la journée ou sur plusieurs jours, sorties à l'aube ou au crépuscule (2 à 4 h), visites culturelles respectueuses avec les communautés locales et safaris entièrement sur mesure.",
        },
        {
          id: "destinations-combine",
          question: "Quelles destinations peut-on visiter et combiner au Kenya ?",
          answer:
            "Vous pouvez explorer le Maasai Mara, Amboseli, Tsavo, le lac Nakuru, Samburu, Nairobi ou Diani et la Côte, ou associer plusieurs parcs avec des journées paisibles au bord de l'océan Indien.",
        },
        {
          id: "group-size",
          question: "Pour quelles tailles de groupe organisez-vous les voyages ?",
          answer:
            "Nous privilégions les petits groupes pour garder le calme de la savane. En solo, en couple, en famille ou en groupe privé jusqu'à 16 voyageurs, tout est adapté à votre groupe.",
        },
        {
          id: "who-you-talk-to",
          question: "Avec qui vais-je échanger lors de ma demande ?",
          answer:
            "Vous parlez directement à notre équipe basée à Avenue Building, Floor 3, Ngong Road, Nairobi, Kenya — via WhatsApp ou au +254 701 969 194.",
        },
        {
          id: "special-requests",
          question: "Pouvez-vous organiser un voyage autour de la photo, des oiseaux ou d'une occasion spéciale ?",
          answer:
            "Oui. Anniversaire, demande en mariage, photographie animalière ou observation des oiseaux : précisez-le dans vos notes et nous adapterons horaires, étapes et guides.",
        },
      ],
    },
    enquiry: {
      title: "Votre safari commence par une conversation.",
      subtitle:
        "Indiquez où vous souhaitez aller, quand et ce qui vous attire. Vos réponses ouvrent directement une discussion WhatsApp avec Tanga Trails.",
      skipTitle: "Vous préférez passer le formulaire ?",
      skipCopy: "Envoyez-nous un message ou appelez sans engagement. Vous parlez directement à notre équipe.",
      whatsappPrefix: "WhatsApp",
      callPrefix: "Appeler",
      nameLabel: "Nom complet",
      namePlaceholder: "Amina Wanjiru",
      nameError: "Merci d'indiquer votre nom complet (au moins 2 caractères).",
      phoneLabel: "Téléphone / numéro WhatsApp",
      phoneError: "Ajoutez un numéro pour que nous puissions vous répondre.",
      phoneInvalidError: "Saisissez un numéro valide (7 à 15 chiffres).",
      emailLabel: "Adresse e-mail",
      emailOptional: "(facultatif)",
      emailPlaceholder: "amina@example.com",
      emailError: "Saisissez une adresse e-mail valide ou laissez ce champ vide.",
      destinationLabel: "Destination souhaitée",
      destinationEmptyOption: "Pas encore sûr, surprenez-nous",
      tripTypeLegend: "Type de voyage",
      tripTypes: {
        day: "À la journée",
        multi: "Plusieurs jours",
        custom: "Sur mesure",
      },
      datesLabel: "Dates de voyage",
      flexibleLabel: "Mes dates sont flexibles",
      dateFromSr: "Dates de voyage, du",
      dateToSr: "Dates de voyage, au",
      dateOrderError: "La date de retour doit être égale ou postérieure au départ.",
      flexibleHint: "Aucun souci. Nous vous proposerons la meilleure saison pour votre itinéraire.",
      groupLabel: "Taille du groupe",
      decreaseGroup: "Réduire la taille du groupe",
      increaseGroup: "Augmenter la taille du groupe",
      travelerSingular: "voyageur",
      travelerPlural: "voyageurs",
      notesLabel: "Autre chose ?",
      notesOptional: "(facultatif)",
      notesPlaceholder:
        "Anniversaire, photo, ornithologie, demande en mariage en brousse... Dites-nous tout.",
      submitButton: "Envoyer sur WhatsApp",
      defaultStatus: "Ouvre WhatsApp (+254 701 969 194) avec vos informations déjà pré-remplies.",
      errorStatus: "Merci de vérifier les champs indiqués ci-dessus avant l'envoi.",
      successStatus:
        "Transfert vers WhatsApp (+254 701 969 194) avec votre demande pré-remplie. Appuyez sur Envoyer dans WhatsApp pour finaliser.",
      openWhatsappDirectly: "Ouvrir WhatsApp directement",
      experienceSelectedLabel: "Expérience choisie",
      clearExperienceAria: "Effacer l'expérience choisie",
      emailLink: "Ou envoyez-nous un e-mail",
      mailSubjectPrefix: "Demande de safari de",
      mailWebsiteFallback: "le site web",
      compiledIntro: "Bonjour Tanga Trails,\n\nJe souhaite me renseigner pour organiser un voyage.",
      compiledName: "Nom",
      compiledPhone: "Contact",
      compiledEmail: "E-mail",
      compiledDest: "Destination souhaitée",
      compiledDestFallback: "Pas encore sûr",
      compiledDates: "Dates",
      compiledDatesFlexible: "Flexibles (vous pouvez conseiller la meilleure saison)",
      compiledDatesTbc: "à confirmer",
      compiledDatesTo: "au",
      compiledGroup: "Nombre de voyageurs",
      compiledType: "Type de voyage",
      compiledNotes: "Exigences complémentaires",
      compiledNotesNone: "Aucune précision",
      compiledClosing: "Merci de nous contacter pour organiser les détails.",
    },
    footer: {
      ctaPrefix: "Vous préférez en ",
      ctaAccent: "discuter",
      ctaSuffix: " ?",
      ctaCopy:
        "Envoyez un message et la conversation commence là. Pas d'attente ni d'intermédiaires. Juste vous, Tanga Trails et la route ouverte.",
      whatsappButton: "WhatsApp Tanga Trails",
      planButton: "Planifier mon safari",
      exploreHeading: "Explorer",
      destinationsHeading: "Destinations",
      contactHeading: "Contact",
      whatsappLabel: "(WhatsApp)",
      copyrightSuffix: "Toutes les pistes mènent quelque part.",
      backToTop: "Haut de page",
    },
    stickyWa: {
      planButton: "Planifier mon safari",
      whatsappAria: "Discuter avec Tanga Trails sur WhatsApp",
    },
  },

  sw: {
    site: {
      tagline:
        "Safari na utalii wa wanyamapori kote Kenya, ukipangwa kulingana na msafiri, safari moja baada ya nyingine.",
      nameMeaningNote: "tanga: kutembea na kuzuru.",
      defaultWhatsappMessage:
        "Hujambo Tanga Trails, ningependa kuuliza kuhusu kupanga safari.",
    },
    nav: {
      links: {
        safaris: "Safari",
        destinations: "Maeneo",
        experiences: "Uzoefu",
        about: "Kuhusu",
      },
      planSafari: "Panga Safari Yangu",
      backToTopAria: "Tanga Trails, rudi juu",
      openMenu: "Fungua menyu",
      closeMenu: "Funga menyu",
      drawerEyebrow: "Tembea nasi",
      chatWhatsApp: "Zungumza WhatsApp",
      languageLabel: "Lugha",
      languageSelectAria: "Chagua lugha",
      callAria: "Piga simu +254 701 969 194",
    },
    hero: {
      line1: "Tumezaliwa kutangatanga.",
      line2Prefix: "Tumejengwa kwa ajili ya ",
      line2Accent: "porini",
      line2Suffix: ".",
      subtitle:
        "Safari na utalii wa wanyamapori kote Kenya, ukipangwa kulingana na msafiri, safari moja kwa wakati mmoja.",
      primaryCta: "Panga Safari Yangu",
      secondaryCta: "Tazama Safari Zetu",
      scrollCue: "Endelea",
      scrollCueAria: "Shuka chini kuona uzoefu wa Tanga Trails",
      imageAlt:
        "Tembo wakivuka savana ya dhahabu chini ya mti wa mgunga wakati wa machweo katika Maasai Mara, Kenya.",
    },
    trustedBy: {
      label: "Tunaaminiwa na",
      listAria: "Washirika rasmi wa utalii na uhifadhi nchini Kenya",
    },
    intro: {
      title: "Kenya ya porini, iliyopangwa kulingana na msafiri.",
      p1: "Tanga Trails ni kampuni ya safari yenye makao yake Kenya. Tunapanga ziara za wanyamapori, safari za alfajiri na machweo, na ziara za kitamaduni kulingana na tarehe zako, mapendeleo yako, na mwendo wako.",
      p2: "Hakuna ratiba za kulazimishwa wala haraka. Ni uhalisia wa porini uliopangwa kwa uangalifu.",
      facts: [
        { label: "Makao yake Kenya", note: "tunapanga moja kwa moja kutoka hapa" },
        { label: "Vikundi vidogo", note: "porini kunabaki tulivu" },
        { label: "Mipango kupitia WhatsApp", note: "zungumza na mtu halisi" },
      ],
      imageAlt:
        "Gari la safari la paa wazi likipita kwenye barabara ya udongo mwekundu katika pori la Kenya.",
      welcomeSub: "Karibu sana Kenya.",
    },
    experiencesSection: {
      title: "Safari yako ijayo itakupeleka wapi?",
      subtitle:
        "Njia nne za kutembea. Kila moja imejengwa kulingana na wasafiri wenyewe, si kinyume chake.",
      footerPrompt:
        "Una wazo lingine akilini? Kila njia hapa chini huanza kwa mazungumzo, na safari za kipekee ndizo tunazopenda.",
      footerLink: "Tuambie wazo lako",
      cardAriaSuffix: "Anza maelezo ya safari hii.",
      items: {
        "big-five": {
          name: "Safari za Big Five",
          description:
            "Ziara katika hifadhi maarufu za Kenya, kuanzia Maasai Mara hadi Tsavo, na waongozaji wanaojua wanyama waliko.",
          duration: "Siku nzima au siku nyingi",
          alt: "Simba jike akipumzika kwenye nyasi ndefu za dhahabu nchini Kenya wakati wa alasiri.",
        },
        "golden-hour": {
          name: "Safari za Alfajiri na Machweo",
          description:
            "Ziara za saa za dhahabu zilizopangwa kwa mwanga bora na utulivu wa porini wanyama wanapoamka.",
          duration: "Saa 2 hadi 4",
          alt: "Twiga wawili wakionekana mbele ya machweo mekundu ya Afrika na mti wa mgunga.",
        },
        culture: {
          name: "Ziara za Utamaduni na Jamii",
          description:
            "Ziara za heshima zinazoandaliwa na wenyeji katika vijiji na hifadhi za jamii kwa utaratibu wao wenyewe.",
          duration: "Nusu siku",
          alt: "Wanajamii wa Kimaasai wakiwa wamevalia shuka nyekundu za asili wakitabasamu karibu na kijiji chao Kenya.",
        },
        custom: {
          name: "Safari ya Kipekee",
          description:
            "Njia yako, mwendo wako, vituo vyako. Tunaunda safari nzima kulingana na kundi lako.",
          duration: "Wewe unaamua mwendo",
          alt: "Wasafiri ndani ya gari wazi wakitazama kwa darubini huku mwongozaji akionyesha wanyamapori.",
        },
      },
    },
    destinationsSection: {
      title: "Kenya ina hadithi zaidi ya moja za kusimulia.",
      subtitle:
        "Maeneo saba kwenye ramani yetu. Shuka polepole kwenye njia au chagua sehemu ya kuanzia tupange pamoja.",
      listAria: "Maeneo ya Kenya",
      selectedPrefix: "",
      selectedSuffix: "imeongezwa kwenye ombi lako hapa chini.",
      defaultHint: "Endelea kushuka chini au bonyeza kituo chochote kuruka hapo moja kwa moja.",
      planAround: "Panga kuzunguka",
      items: {
        "maasai-mara": {
          name: "Maasai Mara",
          note: "Mbuga wazi na makazi ya paka wakubwa",
          description: "Nyasi za dhahabu, makundi ya simba, na safari tulivu kuanzia alfajiri.",
          alt: "Tembo wakivuka nyasi za dhahabu chini ya mti wa mgunga huko Maasai Mara.",
        },
        amboseli: {
          name: "Amboseli",
          note: "Tembo chini ya Mlima Kilimanjaro",
          description: "Tambarare pana na makundi makubwa ya tembo mbele ya Mlima Kilimanjaro.",
          alt: "Tembo wakitembea kwenye tambarare huku Mlima Kilimanjaro ukiwa nyuma yao.",
        },
        tsavo: {
          name: "Tsavo",
          note: "Porini lenye udongo mwekundu na anga pana",
          description: "Pori kubwa la kipekee kwa utulivu na utazamaji wa wanyamapori.",
          alt: "Simba katika nyasi za dhahabu za hifadhi ya taifa ya Kenya.",
        },
        "lake-nakuru": {
          name: "Ziwa Nakuru",
          note: "Korongo waridi na hifadhi ya vifaru",
          description: "Ufukwe wa korongo waridi pamoja na makazi salama ya vifaru.",
          alt: "Korongo waridi waliokusanyika kwenye maji ya Ziwa Nakuru.",
        },
        samburu: {
          name: "Samburu",
          note: "Wanyamapori wa kaskazini kando ya Ewaso Nyiro",
          description: "Hifadhi ya kaskazini yenye miti ya minazi kando ya mto na machweo tulivu.",
          alt: "Twiga wakionekana mbele ya machweo ya joto juu ya savana kavu.",
        },
        nairobi: {
          name: "Nairobi",
          note: "Wanyamapori karibu na anga la jiji",
          description: "Ziara za wanyamapori dakika chache kutoka katikati ya jiji la Nairobi.",
          alt: "Wasafiri kwenye safari ndani ya gari wazi katika pori la Kenya.",
        },
        diani: {
          name: "Diani na Pwani",
          note: "Mchanga mweupe baada ya pori",
          description: "Maji ya buluu ya Bahari ya Hindi na ufukwe tulivu baada ya safari ya porini.",
          alt: "Mchanga mweupe na maji ya buluu katika ufukwe wa Diani na jahazi likisafiri.",
        },
      },
    },
    destinationCta: {
      title: "Je, tayari una eneo akilini?",
      copy: "Tuambie unakotaka kwenda. Tutakusaidia kupanga maelezo yote.",
      button: "Panga Safari Yako",
    },
    why: {
      title: "Safari unayohisi imetunzwa vyema.",
      subtitle:
        "Sisi ni timu ndogo kwa makusudi. Kila swali linafika moja kwa moja kwa watu wanaopanga na kuendesha safari yako.",
      pillars: [
        {
          title: "Mipango ya Umakini",
          copy: "Safari zilizopangwa kulingana na uzoefu unaotaka, si ratiba ya nakala moja.",
        },
        {
          title: "Ujuzi wa Wenyeji",
          copy: "Uelewa halisi na wa sasa wa njia, hifadhi, na hali halisi za barabarani.",
        },
        {
          title: "Uzoefu Unaobadilika",
          copy: "Imeundwa kulingana na tarehe zako, mapendeleo yako, na ukubwa wa kundi lako.",
        },
        {
          title: "Mawasiliano ya Moja kwa Moja",
          copy: "Unazungumza na Tanga Trails moja kwa moja kuanzia swali la kwanza hadi uthibitisho.",
        },
      ],
    },
    story: {
      note: "alfajiri juu ya Mara.",
      prefix: "Kumbukumbu bora hutengenezwa ",
      accent: "huko nje",
      suffix: ".",
      cta: "Anza Kupanga",
      imageAlt: "Puto za hewa moto zikipaa juu ya ukungu wa Maasai Mara alfajiri.",
    },
    journey: {
      title: "Kutoka wazo la kwanza hadi barabarani.",
      hint: "Chagua hatua yoyote au shuka chini kuona mchakato",
      listAria: "Hatua za kupanga safari",
      activeLabel: "Sasa",
      doneLabel: "Tayari",
      nextLabel: "Ijayo",
      cta: "Anza na hatua ya kwanza",
      steps: [
        {
          number: "01",
          title: "Tuambie Unachotaka",
          copy: "Tarehe, maeneo, idadi ya watu, mapendeleo. Mistari michache kwenye WhatsApp inatosha kuanza.",
          detail: "Hata tarehe za makadirio au wazo la hifadhi moja zinatosha kuanza kuchora mpango.",
          note: "hatua ya kwanza · anza mazungumzo",
        },
        {
          number: "02",
          title: "Tengeneza Ratiba",
          copy: "Safari yako inapangwa kulingana na ombi lako, ikiwa na machaguo unayoweza kurekebisha.",
          detail:
            "Tunabadilisha makazi, muda wa kuendesha, au kuchanganya pori na pwani hadi ikufae.",
          note: "hatua ya pili · rekebisha njia",
        },
        {
          number: "03",
          title: "Thibitisha Safari Yako",
          copy: "Pitia maelezo, uliza maswali ya mwisho, na uthibitishe ukiona kila kitu kiko sawa.",
          detail: "Njia zilizo wazi, mawasiliano ya mwongozaji, na ratiba zilizothibitishwa na timu yetu.",
          note: "hatua ya tatu · kamilisha",
        },
        {
          number: "04",
          title: "Nenda Ukatalii",
          copy: "Safiri na utengeneze kumbukumbu. Barabara itamalizia mengine.",
          detail: "Mwongozaji wako anakupokea tayari kwa mwanga wa asubuhi na savana wazi.",
          note: "hatua ya nne · safari ianze",
        },
      ],
    },
    testimonials: {
      title: "Maneno kutoka barabarani.",
      subtitle: "Wasafiri waliotembea na Tanga Trails, kwa maneno yao wenyewe.",
      footerPrompt: "Ungependa ya kwako iwe hapa?",
      footerLink: "Anza na mazungumzo",
      items: [
        {
          quote:
            "Tulituma ujumbe wa sauti saa tano usiku, na kufikia asubuhi mpango ulikuwa tayari. Mara ilitupa simba siku ya kwanza, na safari nzima ilionekana imejengwa kwa ajili yetu tu.",
          name: "Amara na Josh",
          trip: "Maasai Mara, siku tatu",
          initials: "AJ",
          place: "Maasai Mara",
        },
        {
          quote:
            "Kilimanjaro ilijitokeza nyuma ya tembo kama ilikuwa sehemu ya mpango. Hakuna kilichoharakishwa. Tulikaa tulipotaka kukaa.",
          name: "Wanjiku K.",
          trip: "Safari ya siku moja Amboseli",
          initials: "WK",
          place: "Amboseli",
        },
        {
          quote:
            "Nilitaka asubuhi za porini na alasiri za ufukweni, na ndicho nilichopata. Kila kitu kiliendeshwa kupitia WhatsApp kwa urahisi kama kupanga na rafiki.",
          name: "Daniel M.",
          trip: "Safari ya kipekee ya pori na pwani",
          initials: "DM",
          place: "Pori na Pwani",
        },
      ],
    },
    faqs: {
      title: "Maswali kutoka njiani.",
      subtitle:
        "Kila unachohitaji kujua kuhusu jinsi Tanga Trails inavyopanga safari za Kenya.",
      boxTitle: "Bado unajiuliza kuhusu njia?",
      boxCopy: "Tuulize moja kwa moja kabla ya kujaza fomu. Watu halisi Nairobi, bila shinikizo.",
      contactUs: "Wasiliana Nasi",
      callLabel: "Piga simu",
      whatsappLabel: "WhatsApp",
      items: [
        {
          id: "planning-process",
          question: "Kupanga safari na Tanga Trails hufanyikaje?",
          answer:
            "Kila safari huanza kwa mazungumzo ya moja kwa moja badala ya ratiba za kulazimishwa. Shiriki tarehe zako, maeneo, ukubwa wa kundi, na mapendeleo kupitia fomu au WhatsApp, nasi tutatayarisha machaguo unayoweza kurekebisha.",
        },
        {
          id: "flexible-dates",
          question: "Je, ninahitaji kuwa na tarehe au eneo kamili kabla ya kuwasiliana nanyi?",
          answer:
            "Hapana kabisa. Kwenye fomu unaweza kuonyesha tarehe zako zinabadilika au kuchagua 'Sijui bado, tushangaze.' Tutakupendekezea msimu na hifadhi bora zaidi.",
        },
        {
          id: "safari-experiences",
          question: "Ni aina gani za safari mnazopanga?",
          answer:
            "Tunapanga safari za Big Five za siku moja au nyingi, safari za alfajiri na machweo (saa 2–4), ziara za heshima za utamaduni na jamii za wenyeji, na safari maalum zilizoundwa kikamilifu kwa ajili yako.",
        },
        {
          id: "destinations-combine",
          question: "Ni maeneo gani ya Kenya tunaweza kutembelea na kuunganisha?",
          answer:
            "Unaweza kutembelea Maasai Mara, Amboseli, Tsavo, Ziwa Nakuru, Samburu, Nairobi, au Diani na Pwani — au kuchanganya hifadhi kadhaa na mapumziko ya pwani.",
        },
        {
          id: "group-size",
          question: "Mnahudumia vikundi vya ukubwa gani?",
          answer:
            "Tunaweka vikundi vidogo kwa makusudi ili porini kubaki na utulivu. Iwe unasafiri peke yako, wawili, na familia, au kundi la hadi wasafiri 16, kila safari inapangwa kulingana na kundi lako.",
        },
        {
          id: "who-you-talk-to",
          question: "Nitakuwa nikizungumza na nani ninapotuma maulizo?",
          answer:
            "Unazungumza moja kwa moja na timu yetu katika Avenue Building, Floor 3, Ngong Road, Nairobi, Kenya — kupitia WhatsApp au simu +254 701 969 194.",
        },
        {
          id: "special-requests",
          question: "Mnaweza kupanga kwa ajili ya upigaji picha, kutazama ndege, au sherehe maalum?",
          answer:
            "Ndiyo. Iwe ni siku ya kuzaliwa, uchumba porini, upigaji picha wa wanyamapori, au kutazama ndege, tuandikie kwenye maelezo nasi tutapanga muda, maeneo, na waongozaji.",
        },
      ],
    },
    enquiry: {
      title: "Safari yako huanza kwa mazungumzo.",
      subtitle:
        "Tuambie unakotaka kwenda, lini, na unachotaka kuona. Majibu yako yanafunguka moja kwa moja kwenye WhatsApp ya timu yetu.",
      skipTitle: "Ungependa kuruka fomu?",
      skipCopy: "Tutumie ujumbe au tupigie simu kwanza, bila masharti. Unazungumza na timu yetu moja kwa moja.",
      whatsappPrefix: "WhatsApp",
      callPrefix: "Piga simu",
      nameLabel: "Jina kamili",
      namePlaceholder: "Amina Wanjiru",
      nameError: "Tafadhali weka jina lako kamili (angalau herufi 2).",
      phoneLabel: "Simu / nambari ya WhatsApp",
      phoneError: "Ongeza nambari ili tuweze kuwasiliana nawe.",
      phoneInvalidError: "Weka nambari sahihi ya simu yenye tarakimu 7–15.",
      emailLabel: "Barua pepe",
      emailOptional: "(hiari)",
      emailPlaceholder: "amina@example.com",
      emailError: "Weka barua pepe sahihi au acha wazi.",
      destinationLabel: "Eneo unalopendelea",
      destinationEmptyOption: "Sijui bado, tushangaze",
      tripTypeLegend: "Aina ya safari",
      tripTypes: {
        day: "Siku moja",
        multi: "Siku nyingi",
        custom: "Maalum",
      },
      datesLabel: "Tarehe za safari",
      flexibleLabel: "Tarehe zangu zinaweza kubadilika",
      dateFromSr: "Tarehe za safari, kuanzia",
      dateToSr: "Tarehe za safari, hadi",
      dateOrderError: "Tarehe ya kurudi lazima iwe sawa au baada ya tarehe ya kuanza.",
      flexibleHint: "Hakuna shida. Tutapendekeza msimu bora kwa njia yako.",
      groupLabel: "Idadi ya wasafiri",
      decreaseGroup: "Punguza idadi ya wasafiri",
      increaseGroup: "Ongeza idadi ya wasafiri",
      travelerSingular: "msafiri",
      travelerPlural: "wasafiri",
      notesLabel: "Jambo lingine?",
      notesOptional: "(hiari)",
      notesPlaceholder:
        "Siku ya kuzaliwa, picha, ndege, au uchumba porini. Tunasikia yote na tunapenda yote.",
      submitButton: "Tuma kupitia WhatsApp",
      defaultStatus: "Inafungua WhatsApp (+254 701 969 194) ikiwa na maelezo yako tayari.",
      errorStatus: "Tafadhali kagua sehemu zilizoangaziwa hapo juu kabla ya kutuma.",
      successStatus:
        "Inahamishiwa kwenye WhatsApp (+254 701 969 194) ikiwa na maelezo yako tayari. Bonyeza Tuma ndani ya WhatsApp kukamilisha.",
      openWhatsappDirectly: "Fungua WhatsApp moja kwa moja",
      experienceSelectedLabel: "Uzoefu uliochaguliwa",
      clearExperienceAria: "Futa uzoefu uliochaguliwa",
      emailLink: "Au tutumie barua pepe",
      mailSubjectPrefix: "Ombi la safari kutoka kwa",
      mailWebsiteFallback: "tovuti",
      compiledIntro: "Hujambo Tanga Trails,\n\nNingependa kuuliza kuhusu kupanga safari.",
      compiledName: "Jina",
      compiledPhone: "Mawasiliano",
      compiledEmail: "Barua pepe",
      compiledDest: "Eneo unalopendelea",
      compiledDestFallback: "Bado sijachagua",
      compiledDates: "Tarehe za safari",
      compiledDatesFlexible: "Zinabadilika (tunaweza kupendekeza msimu bora)",
      compiledDatesTbc: "kuthibitishwa",
      compiledDatesTo: "hadi",
      compiledGroup: "Idadi ya wasafiri",
      compiledType: "Aina ya safari",
      compiledNotes: "Mahitaji mengine",
      compiledNotesNone: "Hakuna",
      compiledClosing: "Tafadhali wasiliana nasi kupanga maelezo zaidi.",
    },
    footer: {
      ctaPrefix: "Ungependa ",
      ctaAccent: "tuzungumze",
      ctaSuffix: "?",
      ctaCopy:
        "Tuma ujumbe na mazungumzo yanaanzia hapo. Hakuna kusubiri kwenye laini. Ni wewe, Tanga Trails, na barabara wazi.",
      whatsappButton: "WhatsApp Tanga Trails",
      planButton: "Panga Safari Yangu",
      exploreHeading: "Chunguza",
      destinationsHeading: "Maeneo",
      contactHeading: "Mawasiliano",
      whatsappLabel: "(WhatsApp)",
      copyrightSuffix: "Kila barabara ina mwisho wake.",
      backToTop: "Rudi juu",
    },
    stickyWa: {
      planButton: "Panga Safari Yangu",
      whatsappAria: "Zungumza na Tanga Trails kwenye WhatsApp",
    },
  },

  de: {
    site: {
      tagline:
        "Safaris und Wildtierreisen durch Kenia, rund um den Reisenden geplant, Reise für Reise.",
      nameMeaningNote: "tanga: umherstreifen.",
      defaultWhatsappMessage:
        "Hallo Tanga Trails, ich möchte eine Safari in Kenia anfragen.",
    },
    nav: {
      links: {
        safaris: "Safaris",
        destinations: "Ziele",
        experiences: "Erlebnisse",
        about: "Über uns",
      },
      planSafari: "Safari planen",
      backToTopAria: "Tanga Trails, nach oben",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      drawerEyebrow: "Mit uns unterwegs",
      chatWhatsApp: "Auf WhatsApp schreiben",
      languageLabel: "Sprache",
      languageSelectAria: "Sprache wählen",
      callAria: "Anrufen: +254 701 969 194",
    },
    hero: {
      line1: "Geboren zum Staunen.",
      line2Prefix: "Gemacht für die ",
      line2Accent: "Wildnis",
      line2Suffix: ".",
      subtitle:
        "Safaris und Naturreisen in Kenia, individuell rund um Ihre Wünsche geplant, Reise für Reise.",
      primaryCta: "Safari planen",
      secondaryCta: "Unsere Erlebnisse",
      scrollCue: "Weiter",
      scrollCueAria: "Zum Tanga-Trails-Erlebnis scrollen",
      imageAlt:
        "Elefanten ziehen bei Sonnenuntergang unter einer einzelnen Akazie durch die goldene Savanne der Maasai Mara.",
    },
    trustedBy: {
      label: "Anerkannt von",
      listAria: "Partnerorganisationen für Tourismus und Naturschutz in Kenia",
    },
    intro: {
      title: "Wildes Kenia, rund um Sie geplant.",
      p1: "Tanga Trails ist ein Safari-Anbieter mit Sitz in Kenia. Wir planen Pirschfahrten, Safaris im goldenen Licht und kulturelle Begegnungen nach Ihren Reisedaten, Interessen und Ihrem Tempo.",
      p2: "Keine starren Schablonen, keine Eile. Einfach die Wildnis, durchdacht arrangiert.",
      facts: [
        { label: "Vor Ort in Kenia", note: "direkt an der Quelle geplant" },
        { label: "Kleine Gruppen", note: "damit der Busch ruhig bleibt" },
        { label: "WhatsApp zuerst", note: "echte Menschen statt Formularwüste" },
      ],
      imageAlt:
        "Ein offener Safari-Land-Cruiser fährt auf einer roten Piste durch das goldene kenianische Buschland.",
      welcomeSub: "Sie sind hier herzlich willkommen.",
    },
    experiencesSection: {
      title: "Wohin führt Ihr nächstes Abenteuer?",
      subtitle:
        "Vier Arten, Kenia zu entdecken. Jede einzelne formt sich um die Reisenden – nicht umgekehrt.",
      footerPrompt:
        "Etwas anderes im Sinn? Jede Route beginnt mit einem Gespräch, und maßgeschneidert ist unser Lieblingswort.",
      footerLink: "Idee teilen",
      cardAriaSuffix: "Anfrage für diese Safari starten.",
      items: {
        "big-five": {
          name: "Big Five Pirschfahrten",
          description:
            "Pirschfahrten in Kenias legendären Parks von der Mara bis Tsavo mit Guides, die genau wissen, wo sich Tiere zeigen.",
          duration: "Tages- oder Mehrtagesfahrt",
          alt: "Eine Löwin ruht im späten Nachmittagslicht im hohen goldenen Gras der Savanne.",
        },
        "golden-hour": {
          name: "Sonnenauf- & -untergangssafaris",
          description:
            "Fahrten zur goldenen Stunde für das beste Licht und die ruhigste Zeit, wenn die Wildnis erwacht.",
          duration: "2 bis 4 Stunden",
          alt: "Zwei Giraffen als Silhouetten vor einem tief-orangenen afrikanischen Sonnenuntergang.",
        },
        culture: {
          name: "Kultur- & Gemeindebesuche",
          description:
            "Respektvolle, lokal geführte Besuche in Dörfern und Schutzgebieten auf Augenhöhe mit der Gemeinschaft.",
          duration: "Halber Tag",
          alt: "Mitglieder der Maasai-Gemeinschaft in traditionellen roten Shukas vor ihrem Dorf in Kenia.",
        },
        custom: {
          name: "Individuelle Safari",
          description:
            "Ihre Route, Ihr Tempo, Ihre Stopps. Wir gestalten die gesamte Reise genau nach Ihren Wünschen.",
          duration: "Sie bestimmen das Tempo",
          alt: "Reisende in einem offenen 4x4 mit Ferngläsern, während ein Guide auf Wildtiere zeigt.",
        },
      },
    },
    destinationsSection: {
      title: "Kenia hat mehr als eine Geschichte zu erzählen.",
      subtitle:
        "Sieben Orte auf unserer Karte. Scrollen Sie entlang des Trails oder wählen Sie einen Startpunkt.",
      listAria: "Kenianische Reiseziele",
      selectedPrefix: "",
      selectedSuffix: "wurde unten zu Ihrer Anfrage hinzugefügt.",
      defaultHint: "Scrollen Sie weiter entlang der Route oder wählen Sie direkt ein Ziel.",
      planAround: "Planen ab",
      items: {
        "maasai-mara": {
          name: "Maasai Mara",
          note: "Weite Savanne und Land der Großkatzen",
          description: "Goldene Grasebenen, Löwenrudel und entspannte Pirschfahrten vom ersten Licht bis zum Abend.",
          alt: "Elefanten überqueren goldenes Grasland unter einer Akazie in der Maasai Mara.",
        },
        amboseli: {
          name: "Amboseli",
          note: "Elefanten vor dem Kilimandscharo",
          description: "Weite Ebenen und große Elefantenherden vor der Kulisse des Kilimandscharo.",
          alt: "Elefanten ziehen über staubige Ebenen mit dem Kilimandscharo im Hintergrund.",
        },
        tsavo: {
          name: "Tsavo",
          note: "Rote Erde, weiter Himmel",
          description: "Riesige, ursprüngliche Buschlandschaft für ruhige Tierbeobachtungen abseits der Massen.",
          alt: "Ein Löwe im goldenen Gras eines kenianischen Nationalparks.",
        },
        "lake-nakuru": {
          name: "Lake Nakuru",
          note: "Flamingos und Nashornschutzgebiet",
          description: "Ufer voller Flamingos und geschützte Lebensräume für Spitz- und Breitmaulnashörner.",
          alt: "Flamingos versammeln sich im flachen Wasser des Lake Nakuru.",
        },
        samburu: {
          name: "Samburu",
          note: "Nördliche Tierwelt am Ewaso Nyiro",
          description: "Trockensavanne im Norden, geprägt von Flusspalmen und warmem Abendlicht.",
          alt: "Giraffen vor einem warmen Sonnenuntergang über der trockenen Savanne.",
        },
        nairobi: {
          name: "Nairobi",
          note: "Wildtiere vor der Skyline",
          description: "Pirschfahrten im offenen Geländewagen nur Minuten vom Stadtzentrum entfernt.",
          alt: "Reisende auf einer Pirschfahrt im offenen Geländewagen in Kenia.",
        },
        diani: {
          name: "Diani und die Küste",
          note: "Weißer Sand nach der Savanne",
          description: "Türkisblaues Meer und ruhige Strände als entspannter Ausklang nach dem Busch.",
          alt: "Weißer Strand und türkises Meer am Diani Beach mit einer traditionellen Dau.",
        },
      },
    },
    destinationCta: {
      title: "Haben Sie schon ein Reiseziel im Sinn?",
      copy: "Sagen Sie uns, wohin Sie reisen möchten. Wir helfen Ihnen bei den Details.",
      button: "Safari planen",
    },
    why: {
      title: "Reisen, bei denen man sich gut betreut fühlt.",
      subtitle:
        "Wir bleiben bewusst klein. Jede Anfrage landet bei genau den Menschen, die Ihre Safari planen und begleiten.",
      pillars: [
        {
          title: "Durchdachte Planung",
          copy: "Reisen rund um Ihr Wunsch-Erlebnis statt starrer Standardpakete.",
        },
        {
          title: "Lokales Wissen",
          copy: "Aktuelle, praxisnahe Kenntnis von Routen, Parks und Bedingungen vor Ort.",
        },
        {
          title: "Flexible Abläufe",
          copy: "Passgenau für Ihre Daten, Ihre Interessen und Ihre Gruppengröße.",
        },
        {
          title: "Direkter Kontakt",
          copy: "Sie sprechen direkt mit Tanga Trails – von der ersten Frage bis zur Bestätigung.",
        },
      ],
    },
    story: {
      note: "Morgendämmerung über der Mara.",
      prefix: "Die besten Erinnerungen entstehen ",
      accent: "dort draußen",
      suffix: ".",
      cta: "Planung starten",
      imageAlt: "Heißluftballons schweben im Morgennebel über die Maasai Mara.",
    },
    journey: {
      title: "Von der ersten Idee auf die offene Piste.",
      hint: "Wählen Sie eine Stufe oder scrollen Sie durch die Phasen",
      listAria: "Schritte der Safari-Planung",
      activeLabel: "Aktiv",
      doneLabel: "Erledigt",
      nextLabel: "Als Nächstes",
      cta: "Mit Schritt eins starten",
      steps: [
        {
          number: "01",
          title: "Sagen Sie uns, was Sie suchen",
          copy: "Daten, Ziele, Gruppengröße, Interessen. Ein paar Zeilen auf WhatsApp genügen zum Start.",
          detail: "Schon grobe Reisedaten oder ein einziger Park reichen für den ersten Entwurf.",
          note: "schritt eins · gespräch starten",
        },
        {
          number: "02",
          title: "Die Reise formen",
          copy: "Wir strukturieren Ihre Safari rund um Ihre Wünsche – mit Optionen zum Anpassen.",
          detail:
            "Wir tauschen Lodges, passen Fahrzeiten an oder verbinden Busch und Küste nach Ihrem Takt.",
          note: "schritt zwei · route verfeinern",
        },
        {
          number: "03",
          title: "Reise bestätigen",
          copy: "Details prüfen, letzte Fragen klären und bestätigen, sobald alles stimmt.",
          detail: "Klare Route, Guide-Kontakte und Parkzeiten direkt mit unserem Team festgezurrt.",
          note: "schritt drei · festmachen",
        },
        {
          number: "04",
          title: "Entdecken & erleben",
          copy: "Reisen und Erinnerungen sammeln. Den Rest übernimmt die Straße.",
          detail: "Ihr Guide erwartet Sie bereit für das erste Licht und entspannte Pirschfahrten.",
          note: "schritt vier · losfahren",
        },
      ],
    },
    testimonials: {
      title: "Stimmen von unterwegs.",
      subtitle: "Reisende, die mit Tanga Trails unterwegs waren, in ihren eigenen Worten.",
      footerPrompt: "Soll Ihre Geschichte die nächste sein?",
      footerLink: "Gespräch beginnen",
      items: [
        {
          quote:
            "Wir haben um 23 Uhr eine Sprachnachricht geschickt, und am Morgen wartete schon ein Plan. Am ersten Tag in der Mara sahen wir Löwen – alles fühlte sich für uns gemacht an.",
          name: "Amara und Josh",
          trip: "Maasai Mara, drei Tage",
          initials: "AJ",
          place: "Maasai Mara",
        },
        {
          quote:
            "Der Kilimandscharo erschien hinter den Elefanten wie bestellt. Nichts wirkte gehetzt oder von der Stange. Wir blieben dort, wo wir bleiben wollten.",
          name: "Wanjiku K.",
          trip: "Tages-Safari in Amboseli",
          initials: "WK",
          place: "Amboseli",
        },
        {
          quote:
            "Ich wollte morgens Wildnis und nachmittags Strand – genau das bekam ich. Alles lief über WhatsApp, so unkompliziert wie eine Planung mit Freunden.",
          name: "Daniel M.",
          trip: "Individuelle Busch- & Küstenreise",
          initials: "DM",
          place: "Busch & Küste",
        },
      ],
    },
    faqs: {
      title: "Fragen vom Trail.",
      subtitle:
        "Alles, was Sie über unsere Safari-Planung in Kenia wissen möchten – von flexiblen Terminen bis zu kleinen Gruppen.",
      boxTitle: "Noch Fragen zur Route?",
      boxCopy: "Fragen Sie uns direkt, bevor Sie etwas ausfüllen. Echte Menschen in Nairobi, ohne Druck.",
      contactUs: "Kontaktieren Sie uns",
      callLabel: "Anrufen",
      whatsappLabel: "WhatsApp",
      items: [
        {
          id: "planning-process",
          question: "Wie läuft die Safari-Planung mit Tanga Trails ab?",
          answer:
            "Jede Reise beginnt mit einem direkten Gespräch statt mit einer festen Vorlage. Teilen Sie Wunschdaten, Ziele, Gruppengröße und Interessen über das Formular oder direkt per WhatsApp, und wir entwerfen passende Optionen.",
        },
        {
          id: "flexible-dates",
          question: "Brauche ich feste Reisedaten oder ein Ziel, bevor ich mich melde?",
          answer:
            "Überhaupt nicht. Im Formular können Sie Ihre Daten als flexibel markieren oder 'Noch unsicher, überrascht uns' wählen. Wir empfehlen Ihnen die beste Reisezeit und passende Parks.",
        },
        {
          id: "safari-experiences",
          question: "Welche Arten von Safari-Erlebnissen organisieren Sie?",
          answer:
            "Wir planen vier Hauptformate: Big-Five-Pirschfahrten, 2–4-stündige Sonnenauf- und -untergangssafaris, respektvolle Kultur- und Gemeindebesuche sowie komplett maßgeschneiderte Safaris.",
        },
        {
          id: "destinations-combine",
          question: "Welche Ziele in Kenia können besucht und kombiniert werden?",
          answer:
            "Sie können Maasai Mara, Amboseli, Tsavo, Lake Nakuru, Samburu, Nairobi oder Diani und die Küste besuchen – oder mehrere Parks mit ruhigen Tagen am Indischen Ozean verbinden.",
        },
        {
          id: "group-size",
          question: "Für welche Gruppengrößen planen Sie?",
          answer:
            "Wir halten Gruppen bewusst klein, damit es draußen ruhig bleibt. Ob allein, zu zweit, als Familie oder in einer privaten Gruppe bis 16 Personen – alles richtet sich nach Ihnen.",
        },
        {
          id: "who-you-talk-to",
          question: "Mit wem spreche ich nach dem Absenden einer Anfrage?",
          answer:
            "Sie sprechen direkt mit unserem Team in Avenue Building, Floor 3, Ngong Road, Nairobi, Kenia – per WhatsApp oder telefonisch unter +254 701 969 194.",
        },
        {
          id: "special-requests",
          question: "Können Sie rund um Fotografie, Vogelbeobachtung oder besondere Anlässe planen?",
          answer:
            "Ja. Ob Geburtstag, Heiratsantrag im Busch, Tierfotografie im besten Licht oder ruhige Vogelrouten – nennen Sie es uns in den Notizen und wir richten Timing und Guides darauf aus.",
        },
      ],
    },
    enquiry: {
      title: "Ihre Safari beginnt mit einem Gespräch.",
      subtitle:
        "Verraten Sie uns, wohin, wann und was Sie erleben möchten. Ihre Angaben öffnen direkt einen WhatsApp-Chat mit unserem Team.",
      skipTitle: "Lieber ohne Formular?",
      skipCopy: "Schreiben oder rufen Sie uns unverbindlich vorab an. Sie sprechen direkt mit unserem Team.",
      whatsappPrefix: "WhatsApp",
      callPrefix: "Anrufen",
      nameLabel: "Vollständiger Name",
      namePlaceholder: "Amina Wanjiru",
      nameError: "Bitte geben Sie Ihren vollständigen Namen an (mind. 2 Zeichen).",
      phoneLabel: "Telefon- / WhatsApp-Nummer",
      phoneError: "Bitte fügen Sie eine Nummer für die Antwort hinzu.",
      phoneInvalidError: "Bitte geben Sie eine gültige Telefonnummer (7–15 Ziffern) ein.",
      emailLabel: "E-Mail-Adresse",
      emailOptional: "(optional)",
      emailPlaceholder: "amina@example.com",
      emailError: "Bitte geben Sie eine gültige E-Mail-Adresse ein oder lassen Sie das Feld leer.",
      destinationLabel: "Wunschziel",
      destinationEmptyOption: "Noch unsicher, überrascht uns",
      tripTypeLegend: "Reiseart",
      tripTypes: {
        day: "Tagessafari",
        multi: "Mehrtägig",
        custom: "Individuell",
      },
      datesLabel: "Reisedaten",
      flexibleLabel: "Meine Daten sind flexibel",
      dateFromSr: "Reisedaten, von",
      dateToSr: "Reisedaten, bis",
      dateOrderError: "Das Rückreisedatum muss am oder nach dem Abreisetag liegen.",
      flexibleHint: "Kein Problem. Wir schlagen die beste Saison für Ihre Route vor.",
      groupLabel: "Gruppengröße",
      decreaseGroup: "Gruppengröße verringern",
      increaseGroup: "Gruppengröße erhöhen",
      travelerSingular: "Reisender",
      travelerPlural: "Reisende",
      notesLabel: "Noch etwas?",
      notesOptional: "(optional)",
      notesPlaceholder:
        "Geburtstage, Fotografie, Vogelbeobachtung, ein Antrag im Busch – wir lieben solche Pläne.",
      submitButton: "Per WhatsApp senden",
      defaultStatus: "Öffnet WhatsApp (+254 701 969 194) mit Ihren bereits ausgefüllten Angaben.",
      errorStatus: "Bitte prüfen Sie die markierten Felder oben vor dem Absenden.",
      successStatus:
        "Weiterleitung zu WhatsApp (+254 701 969 194) mit Ihren vorausgefüllten Angaben. Tippen Sie dort auf Senden, um abzuschließen.",
      openWhatsappDirectly: "WhatsApp direkt öffnen",
      experienceSelectedLabel: "Gewähltes Erlebnis",
      clearExperienceAria: "Gewähltes Erlebnis entfernen",
      emailLink: "Oder lieber per E-Mail",
      mailSubjectPrefix: "Safari-Anfrage von",
      mailWebsiteFallback: "der Website",
      compiledIntro: "Hallo Tanga Trails,\n\nich möchte eine Reise in Kenia anfragen.",
      compiledName: "Name",
      compiledPhone: "Kontakt",
      compiledEmail: "E-Mail",
      compiledDest: "Wunschziel",
      compiledDestFallback: "Noch offen",
      compiledDates: "Reisedaten",
      compiledDatesFlexible: "Flexibel (gerne beste Saison vorschlagen)",
      compiledDatesTbc: "noch offen",
      compiledDatesTo: "bis",
      compiledGroup: "Anzahl Reisende",
      compiledType: "Reiseart",
      compiledNotes: "Weitere Wünsche",
      compiledNotesNone: "Keine",
      compiledClosing: "Bitte melden Sie sich zur weiteren Abstimmung.",
    },
    footer: {
      ctaPrefix: "Lieber persönlich ",
      ctaAccent: "besprechen",
      ctaSuffix: "?",
      ctaCopy:
        "Schicken Sie uns eine Nachricht und das Gespräch beginnt sofort. Keine Warteschleife. Nur Sie, Tanga Trails und die weite Straße.",
      whatsappButton: "WhatsApp Tanga Trails",
      planButton: "Safari planen",
      exploreHeading: "Entdecken",
      destinationsHeading: "Reiseziele",
      contactHeading: "Kontakt",
      whatsappLabel: "(WhatsApp)",
      copyrightSuffix: "Jeder Weg führt irgendwohin.",
      backToTop: "Nach oben",
    },
    stickyWa: {
      planButton: "Safari planen",
      whatsappAria: "Mit Tanga Trails auf WhatsApp chatten",
    },
  },

  es: {
    site: {
      tagline:
        "Safaris y viajes de naturaleza por Kenia, diseñados en torno al viajero, un viaje a la vez.",
      nameMeaningNote: "tanga: deambular.",
      defaultWhatsappMessage:
        "Hola Tanga Trails, me gustaría consultar para planificar un safari.",
    },
    nav: {
      links: {
        safaris: "Safaris",
        destinations: "Destinos",
        experiences: "Experiencias",
        about: "Nosotros",
      },
      planSafari: "Planificar mi safari",
      backToTopAria: "Tanga Trails, volver arriba",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      drawerEyebrow: "Viaja con nosotros",
      chatWhatsApp: "Escribir por WhatsApp",
      languageLabel: "Idioma",
      languageSelectAria: "Seleccionar idioma",
      callAria: "Llamar al +254 701 969 194",
    },
    hero: {
      line1: "Nacidos para explorar.",
      line2Prefix: "Hechos para lo ",
      line2Accent: "salvaje",
      line2Suffix: ".",
      subtitle:
        "Safaris y viajes de vida silvestre en Kenia, organizados en torno a ti, un viaje a la vez.",
      primaryCta: "Planificar mi safari",
      secondaryCta: "Ver experiencias",
      scrollCue: "Seguir",
      scrollCueAria: "Bajar a la experiencia Tanga Trails",
      imageAlt:
        "Elefantes cruzando la sabana dorada bajo una acacia al atardecer en Maasai Mara, Kenia.",
    },
    trustedBy: {
      label: "Respaldados por",
      listAria: "Organismos oficiales de turismo y conservación en Kenia",
    },
    intro: {
      title: "La Kenia salvaje, pensada en torno al viajero.",
      p1: "Tanga Trails es un operador de safaris con base en Kenia. Planificamos recorridos en 4x4, salidas al amanecer y atardecer y visitas culturales según tus fechas, intereses y ritmo, cuidando cada detalle.",
      p2: "Sin plantillas fijas ni prisas. Solo naturaleza, organizada con cuidado, viaje a viaje.",
      facts: [
        { label: "Con base en Kenia", note: "planificado directamente desde origen" },
        { label: "Grupos reducidos", note: "la sabana conserva su calma" },
        { label: "Primero por WhatsApp", note: "hablas con personas reales" },
      ],
      imageAlt:
        "Un Land Cruiser de safari con techo abierto avanzando por un camino de tierra roja en Kenia.",
      welcomeSub: "Aquí eres bienvenido.",
    },
    experiencesSection: {
      title: "¿A dónde te llevará tu próxima aventura?",
      subtitle:
        "Cuatro formas de explorar. Cada una diseñada alrededor de quienes viajan, no al revés.",
      footerPrompt:
        "¿Tienes otra idea en mente? Cada ruta comienza con una conversación y lo hecho a medida es lo nuestro.",
      footerLink: "Cuéntanos tu idea",
      cardAriaSuffix: "Iniciar consulta para este safari.",
      items: {
        "big-five": {
          name: "Safaris Big Five",
          description:
            "Recorridos por las grandes reservas de Kenia, del Mara a Tsavo, con guías que saben dónde mirar.",
          duration: "Día completo o varios días",
          alt: "Una leona descansando entre hierba alta dorada en Kenia al caer la tarde.",
        },
        "golden-hour": {
          name: "Safaris al amanecer y atardecer",
          description:
            "Salidas en la hora dorada pensadas para la mejor luz y la calma de la sabana cuando despierta.",
          duration: "2 a 4 horas",
          alt: "Dos jirafas recortadas contra un atardecer naranja africano junto a una acacia.",
        },
        culture: {
          name: "Visitas culturales y comunitarias",
          description:
            "Encuentros respetuosos y organizados localmente en aldeas y reservas comunitarias.",
          duration: "Medio día",
          alt: "Miembros de la comunidad Maasai con shukas rojas tradicionales sonriendo cerca de su aldea.",
        },
        custom: {
          name: "Safari a medida",
          description:
            "Tu ruta, tu ritmo, tus paradas. Damos forma a todo el viaje según las personas que viajan.",
          duration: "Tú marcas el ritmo",
          alt: "Viajeros en un 4x4 abierto levantando binoculares mientras un guía señala la fauna.",
        },
      },
    },
    destinationsSection: {
      title: "Kenia tiene más de una historia que contar.",
      subtitle:
        "Siete lugares en nuestro mapa. Desliza por el recorrido o elige un punto de partida y trazaremos la ruta juntos.",
      listAria: "Destinos de Kenia",
      selectedPrefix: "",
      selectedSuffix: "se ha añadido a tu consulta abajo.",
      defaultHint: "Sigue bajando para recorrer la ruta o pulsa cualquier parada para ir directo.",
      planAround: "Planificar en",
      items: {
        "maasai-mara": {
          name: "Maasai Mara",
          note: "Sabana abierta y tierra de grandes felinos",
          description: "Praderas doradas, manadas de leones y recorridos sin prisa de alba a ocaso.",
          alt: "Elefantes cruzando praderas doradas bajo una acacia en Maasai Mara.",
        },
        amboseli: {
          name: "Amboseli",
          note: "Elefantes bajo el Kilimanjaro",
          description: "Llanuras abiertas y grandes manadas de elefantes bajo el perfil del Kilimanjaro.",
          alt: "Elefantes cruzando llanuras polvorientas con el monte Kilimanjaro detrás.",
        },
        tsavo: {
          name: "Tsavo",
          note: "Tierra roja y cielos inmensos",
          description: "Amplios paisajes salvajes ideales para observar fauna en calma lejos de multitudes.",
          alt: "Un león entre la hierba dorada de una reserva nacional de Kenia.",
        },
        "lake-nakuru": {
          name: "Lago Nakuru",
          note: "Flamencos y santuario de rinocerontes",
          description: "Orillas cubiertas de flamencos junto a un santuario protegido de rinocerontes.",
          alt: "Flamencos reunidos en las aguas poco profundas del lago Nakuru.",
        },
        samburu: {
          name: "Samburu",
          note: "Fauna del norte junto al Ewaso Nyiro",
          description: "Reserva norteña marcada por palmeras junto al río y atardeceres cálidos.",
          alt: "Jirafas recortadas contra un cálido atardecer sobre la sabana seca.",
        },
        nairobi: {
          name: "Nairobi",
          note: "Fauna salvaje con perfil urbano",
          description: "Salidas en 4x4 abierto a pocos minutos de la capital, ideales para estancias breves.",
          alt: "Viajeros de safari en un 4x4 abierto en la sabana keniana.",
        },
        diani: {
          name: "Diani y la Costa",
          note: "Arena blanca después de la sabana",
          description: "Aguas turquesas del océano Índico y playas serenas para cerrar tu viaje por Kenia.",
          alt: "Arena blanca y agua turquesa en la playa de Diani con un dhow tradicional.",
        },
      },
    },
    destinationCta: {
      title: "¿Ya tienes un destino en mente?",
      copy: "Cuéntanos a dónde quieres ir. Te ayudaremos a dar forma a todos los detalles.",
      button: "Planifica tu safari",
    },
    why: {
      title: "Un viaje en el que te sientes cuidado.",
      subtitle:
        "Somos un equipo pequeño a propósito. Cada consulta llega directamente a quienes planifican y operan tu safari.",
      pillars: [
        {
          title: "Planificación cuidada",
          copy: "Viajes pensados alrededor de la experiencia que buscas, nunca según plantillas fijas.",
        },
        {
          title: "Conocimiento local",
          copy: "Comprensión práctica y actual de rutas, parques y condiciones sobre el terreno.",
        },
        {
          title: "Experiencias flexibles",
          copy: "Adaptadas a tus fechas, tus intereses y el tamaño de tu grupo.",
        },
        {
          title: "Trato directo",
          copy: "Hablas directamente con Tanga Trails, desde la primera duda hasta la confirmación final.",
        },
      ],
    },
    story: {
      note: "amanecer sobre el Mara.",
      prefix: "Los mejores recuerdos se crean ",
      accent: "allí fuera",
      suffix: ".",
      cta: "Empezar a planificar",
      imageAlt: "Globos aerostáticos sobrevolando la neblina de Maasai Mara al amanecer.",
    },
    journey: {
      title: "De la primera idea al camino abierto.",
      hint: "Elige una etapa o desplázate para recorrer el proceso",
      listAria: "Pasos para planificar el safari",
      activeLabel: "Activo",
      doneLabel: "Listo",
      nextLabel: "Siguiente",
      cta: "Empezar por el paso uno",
      steps: [
        {
          number: "01",
          title: "Cuéntanos qué buscas",
          copy: "Fechas, destinos, tamaño de grupo, intereses. Unas líneas por WhatsApp bastan para empezar.",
          detail: "Incluso fechas aproximadas o la idea de un solo parque bastan para empezar a esbozar.",
          note: "paso uno · abrir charla",
        },
        {
          number: "02",
          title: "Dar forma al viaje",
          copy: "Estructuramos tu safari alrededor de tu petición, con opciones que puedes ajustar.",
          detail:
            "Cambiamos alojamientos, horarios o combinamos sabana y costa hasta lograr el ritmo ideal.",
          note: "paso dos · ajustar ruta",
        },
        {
          number: "03",
          title: "Confirmar tu viaje",
          copy: "Revisa cada detalle, resuelve tus últimas dudas y confirma cuando lo sientas bien.",
          detail: "Rutas claras, contacto del guía y horarios cerrados directamente con nuestro equipo.",
          note: "paso tres · confirmar",
        },
        {
          number: "04",
          title: "Salir a explorar",
          copy: "Viaja y crea recuerdos inolvidables. El camino hace el resto.",
          detail: "Tu guía te recibe listo para la primera luz, recorridos sin prisa y sabana abierta.",
          note: "paso cuatro · en marcha",
        },
      ],
    },
    testimonials: {
      title: "Voces del camino.",
      subtitle: "Viajeros que exploraron con Tanga Trails, contado con sus propias palabras.",
      footerPrompt: "¿Quieres vivir el tuyo?",
      footerLink: "Empezar una conversación",
      items: [
        {
          quote:
            "Enviamos una nota de voz a las once de la noche y por la mañana ya nos esperaba un plan. El Mara nos regaló leones el primer día y todo pareció hecho solo para los dos.",
          name: "Amara y Josh",
          trip: "Maasai Mara, tres días",
          initials: "AJ",
          place: "Maasai Mara",
        },
        {
          quote:
            "El Kilimanjaro apareció tras los elefantes como parte del plan. Nada se sintió apresurado ni enlatado. Nos detuvimos donde quisimos.",
          name: "Wanjiku K.",
          trip: "Safari de un día en Amboseli",
          initials: "WK",
          place: "Amboseli",
        },
        {
          quote:
            "Quería mañanas de sabana y tardes de playa, y eso fue exactamente lo que viví. Todo funcionó por WhatsApp, tan fácil como organizarlo con un amigo.",
          name: "Daniel M.",
          trip: "Ruta a medida de sabana y costa",
          initials: "DM",
          place: "Sabana y Costa",
        },
      ],
    },
    faqs: {
      title: "Preguntas del camino.",
      subtitle:
        "Todo lo que necesitas saber sobre cómo Tanga Trails organiza safaris en Kenia, desde fechas flexibles hasta grupos pequeños.",
      boxTitle: "¿Aún tienes dudas sobre una ruta?",
      boxCopy: "Pregúntanos directamente antes de llenar nada. Personas reales en Nairobi, sin presión.",
      contactUs: "Contáctanos",
      callLabel: "Llamar",
      whatsappLabel: "WhatsApp",
      items: [
        {
          id: "planning-process",
          question: "¿Cómo funciona la planificación de un safari con Tanga Trails?",
          answer:
            "Cada viaje empieza con una conversación directa en lugar de un paquete cerrado. Comparte tus fechas, destinos, grupo e intereses mediante el formulario o por WhatsApp y diseñamos opciones a tu medida.",
        },
        {
          id: "flexible-dates",
          question: "¿Necesito fechas exactas o un destino definido antes de escribir?",
          answer:
            "Para nada. En el formulario puedes marcar tus fechas como flexibles o elegir 'Aún no lo sé, sorpréndannos'. Te recomendaremos las mejores temporadas y parques.",
        },
        {
          id: "safari-experiences",
          question: "¿Qué tipos de experiencias de safari organizan?",
          answer:
            "Organizamos cuatro experiencias principales: safaris Big Five de día completo o varios días, salidas al amanecer y atardecer (2 a 4 h), visitas culturales respetuosas con comunidades locales y safaris totalmente a medida.",
        },
        {
          id: "destinations-combine",
          question: "¿Qué destinos de Kenia podemos visitar y combinar?",
          answer:
            "Puedes centrar tu viaje en Maasai Mara, Amboseli, Tsavo, Lago Nakuru, Samburu, Nairobi o Diani y la Costa, o combinar varios parques con días tranquilos frente al océano.",
        },
        {
          id: "group-size",
          question: "¿Para qué tamaños de grupo organizan viajes?",
          answer:
            "Mantenemos grupos pequeños a propósito para conservar la calma en la naturaleza. Viajes solo, en pareja, en familia o en grupo privado de hasta 16 viajeros, todo se adapta a tu grupo.",
        },
        {
          id: "who-you-talk-to",
          question: "¿Con quién hablaré al enviar una consulta?",
          answer:
            "Hablas directamente con nuestro equipo en Avenue Building, Floor 3, Ngong Road, Nairobi, Kenia — por WhatsApp o llamando al +254 701 969 194.",
        },
        {
          id: "special-requests",
          question: "¿Pueden planificar en torno a fotografía, aves u ocasiones especiales?",
          answer:
            "Sí. Ya sea un cumpleaños, una propuesta en la sabana, fotografía de fauna o avistamiento de aves, indícalo en las notas y ajustaremos horarios, lugares y guías.",
        },
      ],
    },
    enquiry: {
      title: "Tu safari comienza con una conversación.",
      subtitle:
        "Cuéntanos a dónde quieres ir, cuándo y qué te gustaría vivir. Tus respuestas abren directamente un chat de WhatsApp con nuestro equipo.",
      skipTitle: "¿Prefieres saltarte el formulario?",
      skipCopy: "Escríbenos o llámanos primero sin compromiso. Hablas directamente con nuestro equipo.",
      whatsappPrefix: "WhatsApp",
      callPrefix: "Llamar",
      nameLabel: "Nombre completo",
      namePlaceholder: "Amina Wanjiru",
      nameError: "Por favor escribe tu nombre completo (mínimo 2 caracteres).",
      phoneLabel: "Teléfono / número de WhatsApp",
      phoneError: "Añade un número para poder responderte.",
      phoneInvalidError: "Introduce un número de teléfono válido (7–15 dígitos).",
      emailLabel: "Correo electrónico",
      emailOptional: "(opcional)",
      emailPlaceholder: "amina@example.com",
      emailError: "Introduce un correo válido o deja este campo vacío.",
      destinationLabel: "Destino preferido",
      destinationEmptyOption: "Aún no lo sé, sorpréndannos",
      tripTypeLegend: "Tipo de viaje",
      tripTypes: {
        day: "Un día",
        multi: "Varios días",
        custom: "A medida",
      },
      datesLabel: "Fechas de viaje",
      flexibleLabel: "Mis fechas son flexibles",
      dateFromSr: "Fechas de viaje, desde",
      dateToSr: "Fechas de viaje, hasta",
      dateOrderError: "La fecha de regreso debe ser igual o posterior a la salida.",
      flexibleHint: "Sin problema. Te sugeriremos la mejor temporada para tu ruta.",
      groupLabel: "Tamaño del grupo",
      decreaseGroup: "Reducir tamaño del grupo",
      increaseGroup: "Aumentar tamaño del grupo",
      travelerSingular: "viajero",
      travelerPlural: "viajeros",
      notesLabel: "¿Algo más?",
      notesOptional: "(opcional)",
      notesPlaceholder:
        "Cumpleaños, fotografía, observación de aves, una propuesta en la sabana... Cuéntanoslo todo.",
      submitButton: "Enviar por WhatsApp",
      defaultStatus: "Abre WhatsApp (+254 701 969 194) con tus datos ya rellenados.",
      errorStatus: "Por favor revisa los campos señalados arriba antes de enviar.",
      successStatus:
        "Abriendo WhatsApp (+254 701 969 194) con tu consulta rellenada. Pulsa Enviar dentro de WhatsApp para completarla.",
      openWhatsappDirectly: "Abrir WhatsApp directamente",
      experienceSelectedLabel: "Experiencia elegida",
      clearExperienceAria: "Quitar experiencia elegida",
      emailLink: "O escríbenos por correo",
      mailSubjectPrefix: "Consulta de safari de",
      mailWebsiteFallback: "la web",
      compiledIntro: "Hola Tanga Trails,\n\nMe gustaría consultar para planificar un viaje.",
      compiledName: "Nombre",
      compiledPhone: "Contacto",
      compiledEmail: "Correo electrónico",
      compiledDest: "Destino preferido",
      compiledDestFallback: "Por definir",
      compiledDates: "Fechas de viaje",
      compiledDatesFlexible: "Flexibles (pueden sugerir la mejor temporada)",
      compiledDatesTbc: "por confirmar",
      compiledDatesTo: "a",
      compiledGroup: "Número de viajeros",
      compiledType: "Tipo de viaje",
      compiledNotes: "Requisitos adicionales",
      compiledNotesNone: "Ninguno",
      compiledClosing: "Por favor contáctanos para coordinar los detalles.",
    },
    footer: {
      ctaPrefix: "¿Prefieres ",
      ctaAccent: "conversarlo",
      ctaSuffix: "?",
      ctaCopy:
        "Envía un mensaje y la conversación empieza ahí. Sin esperas ni intermediarios. Solo tú, Tanga Trails y la ruta abierta.",
      whatsappButton: "WhatsApp Tanga Trails",
      planButton: "Planificar mi safari",
      exploreHeading: "Explorar",
      destinationsHeading: "Destinos",
      contactHeading: "Contacto",
      whatsappLabel: "(WhatsApp)",
      copyrightSuffix: "Todos los caminos llevan a algún lugar.",
      backToTop: "Volver arriba",
    },
    stickyWa: {
      planButton: "Planificar mi safari",
      whatsappAria: "Chatear con Tanga Trails en WhatsApp",
    },
  },
};
