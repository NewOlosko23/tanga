import { useCallback, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import type { ExperienceId } from "./data/experiences";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import TrailThread from "./components/TrailThread";
import Introduction from "./components/Introduction";
import ExperiencesSection from "./components/ExperiencesSection";
import DestinationsStrip from "./components/DestinationsStrip";
import DestinationPrompt from "./components/DestinationPrompt";
import WhyTangatanga from "./components/WhyTangatanga";
import StorySection from "./components/StorySection";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FaqSection from "./components/FaqSection";
import EnquiryForm from "./components/EnquiryForm";
import Footer from "./components/Footer";
import StickyWhatsApp from "./components/StickyWhatsApp";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Tanga Trails: DISCOVER -> EXPLORE -> TRUST -> ENQUIRE.
 * A static single-page site; the enquiry compiles into a wa.me link.
 */
function AppContent() {
  const [presetDestination, setPresetDestination] = useState("");
  const [presetExperience, setPresetExperience] = useState<ExperienceId | "">("");

  const scrollToEnquire = useCallback(() => {
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  const chooseDestination = useCallback(
    (destinationId: string) => {
      setPresetDestination(destinationId);
      scrollToEnquire();
    },
    [scrollToEnquire]
  );

  const chooseExperience = useCallback(
    (experienceId: ExperienceId) => {
      setPresetExperience(experienceId);
      scrollToEnquire();
    },
    [scrollToEnquire]
  );

  return (
    <div className="relative overflow-x-clip bg-parchment text-ink">
      <TrailThread />
      <Navbar />

      <main>
        <Hero />
        <TrustedBy />
        <Introduction />
        <ExperiencesSection onSelectExperience={chooseExperience} />
        <DestinationsStrip selected={presetDestination} onSelect={chooseDestination} />
        <DestinationPrompt />
        <WhyTangatanga />
        <div className="relative">
          <StorySection />
          <div data-story-dwell className="h-[38dvh] min-h-[220px]" aria-hidden="true" />
          <HowItWorks />
        </div>
        <Testimonials />
        <FaqSection />
        <EnquiryForm
          presetDestination={presetDestination}
          presetExperience={presetExperience}
          onClearPresetExperience={() => setPresetExperience("")}
        />
      </main>

      <Footer onChooseDestination={chooseDestination} />
      <StickyWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
