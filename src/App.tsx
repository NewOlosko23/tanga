import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrailThread from "./components/TrailThread";
import Introduction from "./components/Introduction";
import ExperiencesSection from "./components/ExperiencesSection";
import DestinationsStrip from "./components/DestinationsStrip";
import WhyTangatanga from "./components/WhyTangatanga";
import StorySection from "./components/StorySection";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import SocialSection from "./components/SocialSection";
import EnquiryForm from "./components/EnquiryForm";
import FinalCTA from "./components/FinalCTA";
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
export default function App() {
  const [presetDestination, setPresetDestination] = useState("");

  const chooseDestination = useCallback((name: string) => {
    setPresetDestination(name);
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
        <WhyTangatanga />
        <StorySection />
        <HowItWorks />
        <Testimonials />
        <SocialSection />
        <EnquiryForm presetDestination={presetDestination} />
        <FinalCTA />
      </main>

      <Footer onChooseDestination={chooseDestination} />
      <StickyWhatsApp />
    </div>
  );
}
