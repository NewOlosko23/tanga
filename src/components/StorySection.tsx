import { ArrowRight } from "@phosphor-icons/react";
import Reveal from "./Reveal";

const STORY_IMAGE =
  "https://image.qwenlm.ai/generated-images/56dafb50-e4d7-410b-ae10-1de98d052bb3/_result.png";

/**
 * One immersive full-width photograph and a quiet statement.
 * Breathing room between the information-dense sections.
 */
export default function StorySection() {
  return (
    <section id="story" className="t-dark relative flex min-h-[72vh] items-end overflow-hidden bg-ink">
      <img
        src={STORY_IMAGE}
        alt="Hot air balloons drifting over the misty Maasai Mara at dawn."
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/20" aria-hidden="true" />

      <p className="font-hand absolute right-[6%] top-[16%] hidden rotate-2 text-parchment/85 md:block">
        dawn over the Mara.
      </p>

      <div className="container-x relative py-24 md:py-32">
        <Reveal>
          <h2 className="text-display max-w-2xl text-parchment">
            The best memories are made <em className="italic text-ember">out there</em>.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <a href="#enquire" className="link-trail mt-8 text-base text-ember">
            Start Planning
            <ArrowRight size={18} weight="bold" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
