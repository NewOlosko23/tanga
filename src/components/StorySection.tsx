import { useEffect, useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { calculateStoryParallax } from "../utils/parallax";
import Reveal from "./Reveal";
import SafariImage from "./SafariImage";

const STORY_IMAGE =
  "https://image.qwenlm.ai/generated-images/56dafb50-e4d7-410b-ae10-1de98d052bb3/_result.png";

/**
 * Full-screen Maasai Mara dawn photograph pinned with layered parallax
 * so the following HowItWorks section rises cleanly over it like a curtain.
 */
export default function StorySection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      const wrapper = section?.parentElement;
      if (!section || !wrapper) return;

      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
      const nextEl = section.nextElementSibling;
      const dwellHeight =
        nextEl && nextEl.hasAttribute("data-story-dwell")
          ? nextEl.getBoundingClientRect().height
          : 0;

      const state = calculateStoryParallax(
        window.scrollY,
        wrapperTop,
        section.offsetHeight,
        window.innerHeight,
        mediaQuery.matches,
        dwellHeight
      );

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(0, ${state.imageY}px, 0) scale(${state.imageScale})`;
      }
      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(state.scrimOpacity);
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, ${state.contentY}px, 0)`;
        contentRef.current.style.opacity = String(state.contentOpacity);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    mediaQuery.addEventListener("change", schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mediaQuery.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      data-testid="story-section"
      className="t-dark sticky top-0 z-0 flex h-[100dvh] min-h-screen w-full items-end overflow-hidden bg-ink"
    >
      {/* Parallax balloon photograph with generous top/bottom bleed */}
      <div
        ref={bgLayerRef}
        data-testid="story-parallax-layer"
        className="pointer-events-none absolute inset-x-0 -top-[18%] h-[136%] origin-center will-change-transform"
      >
        <SafariImage
          src={STORY_IMAGE}
          alt={t.story.imageAlt}
          surface="dark"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/20"
        aria-hidden="true"
      />
      <div
        ref={scrimRef}
        className="pointer-events-none absolute inset-0 bg-ink"
        style={{ opacity: 0.2 }}
        aria-hidden="true"
      />

      <p className="font-hand absolute right-[6%] top-[16%] hidden rotate-2 text-parchment/85 md:block">
        {t.story.note}
      </p>

      <div
        ref={contentRef}
        className="container-x relative pb-28 pt-24 will-change-[transform,opacity] md:py-32"
      >
        <Reveal>
          <h2 className="text-display max-w-2xl text-parchment">
            {t.story.prefix}
            <span className="text-ember">{t.story.accent}</span>
            {t.story.suffix}
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <a href="#enquire" className="link-trail mt-8 text-base text-ember">
            {t.story.cta}
            <ArrowRight size={18} weight="bold" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
