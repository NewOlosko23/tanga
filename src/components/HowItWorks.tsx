import { ArrowRight } from "@phosphor-icons/react";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Tell Us What You Want",
    copy: "Dates, destinations, group size, interests. A few lines on WhatsApp is enough to begin.",
  },
  {
    number: "02",
    title: "Shape the Trip",
    copy: "Your safari gets structured around the request, with options you can push back on.",
  },
  {
    number: "03",
    title: "Confirm Your Journey",
    copy: "Review the details, ask the last questions, and confirm when it feels right.",
  },
  {
    number: "04",
    title: "Go Explore",
    copy: "Travel, and make the memories. The road does the rest.",
  },
];

/**
 * Visually minimal: numbered waypoints joined by a dashed trail line.
 */
export default function HowItWorks() {
  return (
    <section id="journey" className="relative bg-parchment-deep py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Your Journey</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-display mt-6">
              From first idea to <em className="italic">open road</em>.
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-14 md:mt-16">
          {/* Dashed trail threading the numbered waypoints */}
          <div
            className="absolute left-5 top-0 hidden h-px w-full border-t border-dashed border-moss/40 lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 60}>
                <div className="relative">
                  <span className="relative z-10 flex size-10 items-center justify-center rounded-full border border-moss/40 bg-parchment-deep font-display text-sm font-bold text-ember-deep">
                    {step.number}
                  </span>
                  <h3 className="text-h3 mt-5">{step.title}</h3>
                  <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-soft-ink">
                    {step.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <a href="#enquire" className="link-trail mt-14 text-ember-deep">
            Start with step one
            <ArrowRight size={18} weight="bold" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
