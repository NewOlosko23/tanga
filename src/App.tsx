import { useCallback, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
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
 * Tangatanga Trails: DISCOVER -> EXPLORE -> TRUST -> ENQUIRE.
 * A static single-page site; the enquiry compiles into a wa.me link.
 */
function AppContent() {
  const [presetDestination, setPresetDestination] = useState("");

  const chooseDestination = useCallback((destinationId: string) => {
    setPresetDestination(destinationId);
    const target = document.getElementById("enquire");
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  return (
    <div className="relative overflow-x-clip bg-parchment text-ink">
      <TrailThread />
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <ExperiencesSection />
        <DestinationsStrip selected={presetDestination} onSelect={chooseDestination} />
        <DestinationPrompt />
        <WhyTangatanga />
        <div className="relative">
          <StorySection />
          <div data-story-dwell className="h-[42dvh] min-h-[260px]" aria-hidden="true" />
          <HowItWorks />
        </div>
        <Testimonials />
        <FaqSection />
        <EnquiryForm presetDestination={presetDestination} />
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
