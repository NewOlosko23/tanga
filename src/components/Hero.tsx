import { useEffect, useRef } from "react";
import { ArrowRight, CaretDoubleDown } from "@phosphor-icons/react";
import heroImage from "../assets/images/maasai_mara_hero_1796104885080.jpg";
import { useLanguage } from "../context/LanguageContext";
import { calculateHeroParallax } from "../utils/parallax";

/**
 * Full-bleed Maasai Mara photograph, bottom-heavy scrim, brand-rooted
 * headline, layered scroll parallax, and the trail line drawing itself in once on load.
 */
export default function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const noteLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const state = calculateHeroParallax(
        window.scrollY,
        section.offsetHeight,
        mediaQuery.matches
      );

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(0, ${state.imageY}px, 0) scale(${state.imageScale})`;
      }
      if (noteLayerRef.current) {
        noteLayerRef.current.style.transform = `translate3d(0, ${state.noteY}px, 0)`;
      }
      if (contentLayerRef.current) {
        contentLayerRef.current.style.transform = `translate3d(0, ${state.contentY}px, 0)`;
      }
      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = String(state.scrollCueOpacity);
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
      id="top"
      ref={sectionRef}
      className="t-dark relative flex min-h-svh items-end overflow-hidden bg-ink"
    >
      {/* Background image layer with 22% top / 6% bottom bleed for gap-free scroll parallax */}
      <div
        ref={bgLayerRef}
        data-testid="hero-parallax-layer"
        className="pointer-events-none absolute inset-x-0 -top-[22%] h-[128%] origin-center will-change-transform"
      >
        <img
          src={heroImage}
          alt={t.hero.imageAlt}
          className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.05]"
          referrerPolicy="no-referrer"
          {...({ fetchpriority: "high" } as Record<string, string>)}
          decoding="async"
        />
      </div>

      {/* Bottom-heavy & left scrim for legibility, preserving crisp clarity across the herd and sky */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/50 via-ink/10 to-transparent"
        aria-hidden="true"
      />

      {/* Handwritten destination note, floating mid-plane */}
      <div
        ref={noteLayerRef}
        className="pointer-events-none absolute right-[7%] top-[26%] hidden will-change-transform sm:block"
      >
        <p
          className="font-hand hero-rise relative -rotate-3 text-parchment/95 drop-shadow-[0_2px_10px_rgba(12,20,15,0.45)]"
          style={{ animationDelay: "900ms" }}
        >
          Maasai Mara.
          <svg
            className="absolute -bottom-5 left-2 h-5 w-14 text-parchment/75"
            viewBox="0 0 56 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 4 C 16 14, 34 16, 50 10 M50 10 l-7 -4 M50 10 l-8 2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>

      <div
        ref={contentLayerRef}
        className="container-x relative pb-16 pt-28 will-change-transform sm:pb-20 sm:pt-32 md:pb-28 md:pt-36"
      >
        <div className="max-w-3xl">
          <h1 className="text-hero hero-rise text-parchment" style={{ animationDelay: "40ms" }}>
            {t.hero.line1}
            <br />
            {t.hero.line2Prefix}
            <span className="text-ember">{t.hero.line2Accent}</span>
            {t.hero.line2Suffix}
          </h1>

          <p
            className="text-body hero-rise mt-6 max-w-xl text-parchment/85"
            style={{ animationDelay: "100ms" }}
          >
            {t.hero.subtitle}
          </p>

          <div className="hero-rise mt-8 flex items-center" style={{ animationDelay: "150ms" }}>
            <a
              href="#enquire"
              data-testid="hero-primary-cta"
              className="btn btn-ember px-7 py-3.5 text-base shadow-[0_14px_34px_-12px_oklch(12%_0.025_155/0.8)]"
            >
              {t.hero.primaryCta}
              <ArrowRight size={18} weight="bold" />
            </a>
          </div>

          {/* The trail line: draws in once on first load */}
          <div className="hero-rise mt-9" style={{ animationDelay: "200ms" }}>
            <svg
              className="h-14 w-full max-w-[34rem] text-ember"
              viewBox="0 0 560 60"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <mask id="hero-trail-mask">
                  <path
                    className="trail-draw-mask"
                    d="M8 42 C 100 6, 190 54, 288 30 C 372 10, 458 50, 544 22"
                    pathLength={1}
                    stroke="#fff"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </mask>
              </defs>
              <path
                d="M8 42 C 100 6, 190 54, 288 30 C 372 10, 458 50, 544 22"
                pathLength={1}
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="0.005 0.016"
                fill="none"
                mask="url(#hero-trail-mask)"
              />
              <circle className="trail-dot" cx="8" cy="42" r="4" fill="currentColor" />
              <circle className="trail-dot" cx="544" cy="22" r="5" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Quiet scroll cue */}
      <a
        ref={scrollCueRef}
        href="#experience"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-parchment/60 transition-colors duration-200 ease-out hover:text-ember md:flex"
        aria-label={t.hero.scrollCueAria}
      >
        <span className="eyebrow">{t.hero.scrollCue}</span>
        <CaretDoubleDown size={16} weight="bold" />
      </a>
    </section>
  );
}
