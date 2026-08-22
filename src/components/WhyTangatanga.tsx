import {
  ChatCircleDots,
  Compass,
  MapTrifold,
  SlidersHorizontal,
  type Icon,
} from "@phosphor-icons/react";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type Pillar = {
  icon: Icon;
  title: string;
  copy: string;
};

const pillars: Pillar[] = [
  {
    icon: Compass,
    title: "Thoughtful Planning",
    copy: "Trips organized around the experience you want, not a fixed itinerary template.",
  },
  {
    icon: MapTrifold,
    title: "Local Knowledge",
    copy: "Practical, current understanding of routes, parks, and conditions on the ground.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexible Experiences",
    copy: "Shaped around your dates, your interests, and your group size.",
  },
  {
    icon: ChatCircleDots,
    title: "Direct Communication",
    copy: "You talk to Tangatanga directly, from first question to final confirmation.",
  },
];

/**
 * Four concise pillars on a quiet field-notes panel.
 * Restrained Phosphor iconography, nothing oversized.
 */
export default function WhyTangatanga() {
  return (
    <section id="why" className="relative bg-parchment py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="rounded-[28px] border border-sand-line bg-parchment-deep px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
              <div>
                <Eyebrow>Why Tangatanga</Eyebrow>
                <h2 className="text-display mt-6">
                  Travel that feels <em className="italic">looked after</em>.
                </h2>
                <p className="text-body mt-6 max-w-md text-soft-ink">
                  We are a small operation on purpose. Every enquiry lands with the people who
                  will actually plan and run your safari.
                </p>
              </div>

              <div className="grid gap-x-10 sm:grid-cols-2">
                {pillars.map((pillar, i) => {
                  const IconComp = pillar.icon;
                  return (
                    <Reveal key={pillar.title} delay={i * 60}>
                      <div className="border-t border-dashed border-moss/40 pt-5">
                        <IconComp size={22} weight="duotone" className="text-moss" />
                        <h3 className="text-h3 mt-3.5">{pillar.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-soft-ink">{pillar.copy}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
