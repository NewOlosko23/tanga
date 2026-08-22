import { experiences } from "../data/experiences";
import ExperienceCard from "./ExperienceCard";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

/**
 * Featured experiences in an asymmetric editorial grid:
 * one tall anchor card, two stacked, one wide custom-safari card.
 */
export default function ExperiencesSection() {
  const [bigFive, sunset, culture, custom] = experiences;

  return (
    <section id="safaris" className="relative bg-parchment-deep py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Explore</Eyebrow>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-display mt-6">
                Where will your next <em className="italic">adventure</em> take you?
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-body max-w-sm text-soft-ink md:pb-2 md:text-right">
              Four ways to wander. Each one shaped around the people traveling, not the other way
              around.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(17rem,1fr))]">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <ExperienceCard experience={bigFive} index={0} tall />
          </Reveal>
          <Reveal delay={60} className="lg:col-span-5">
            <ExperienceCard experience={sunset} index={1} />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <ExperienceCard experience={culture} index={2} />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-12">
            <ExperienceCard experience={custom} index={3} wide />
          </Reveal>
        </div>

        <Reveal delay={80}>
          <p className="text-meta mt-8 text-soft-ink/80">
            Something else in mind? Every route below starts as a conversation, and custom is our
            favorite word.{" "}
            <a href="#enquire" className="link-trail text-ember-deep">
              Tell us your idea
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
