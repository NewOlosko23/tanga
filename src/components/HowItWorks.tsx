import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import {
  calculateJourneyScrollState,
  getScrollYForJourneyStep,
} from "../utils/journeyScroll";
import Reveal from "./Reveal";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Scroll-triggered 4-step journey runway rising over the full-screen StorySection.
 * A clean sliding card highlighter advances sequentially from step 01 through step 04
 * on scroll without progress-line clutter.
 */
export default function HowItWorks() {
  const { t } = useLanguage();
  const steps = t.journey.steps;
  const [activeIndex, setActiveIndex] = useState(0);

  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const clearProgrammaticLock = () => {
      programmaticTargetRef.current = null;
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
        programmaticTimerRef.current = null;
      }
    };

    const getStickyTopOffset = () => {
      if (!stickyRef.current) return 80;
      const top = Number.parseFloat(getComputedStyle(stickyRef.current).top);
      return Number.isFinite(top) ? top : 80;
    };

    const syncFromScroll = () => {
      rafId = 0;
      const runway = runwayRef.current;
      const sticky = stickyRef.current;
      if (!runway || !sticky) return;

      if (programmaticTargetRef.current !== null) {
        if (Math.abs(window.scrollY - programmaticTargetRef.current) < 6) {
          clearProgrammaticLock();
        } else {
          return;
        }
      }

      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const next = calculateJourneyScrollState(
        window.scrollY,
        runwayTop,
        runway.offsetHeight,
        sticky.offsetHeight,
        getStickyTopOffset(),
        steps.length
      );

      if (next.activeIndex !== activeIndexRef.current) {
        activeIndexRef.current = next.activeIndex;
        setActiveIndex(next.activeIndex);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("wheel", clearProgrammaticLock, { passive: true });
    window.addEventListener("touchstart", clearProgrammaticLock, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      clearProgrammaticLock();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", clearProgrammaticLock);
      window.removeEventListener("touchstart", clearProgrammaticLock);
    };
  }, [steps.length]);

  const jumpToStep = (index: number) => {
    setActiveIndex(index);
    activeIndexRef.current = index;
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky) return;

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const parsedTop = Number.parseFloat(getComputedStyle(sticky).top);
    const stickyTopOffset = Number.isFinite(parsedTop) ? parsedTop : 80;

    const targetY = getScrollYForJourneyStep(
      index,
      runwayTop,
      runway.offsetHeight,
      sticky.offsetHeight,
      stickyTopOffset,
      steps.length
    );

    const reduced = prefersReducedMotion();
    if (!reduced) {
      programmaticTargetRef.current = targetY;
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticTargetRef.current = null;
        programmaticTimerRef.current = null;
      }, 950);
    }

    window.scrollTo({
      top: targetY,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const handleStepKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      jumpToStep((index + 1) % steps.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      jumpToStep((index - 1 + steps.length) % steps.length);
    }
  };

  const active = steps[activeIndex];

  return (
    <section
      id="journey"
      className="relative z-10 bg-parchment-deep pb-20 pt-12 shadow-[0_-28px_70px_-18px_oklch(14%_0.025_155/0.55)] md:py-20"
    >
      <div
        ref={runwayRef}
        data-testid="journey-runway"
        className="container-x relative min-h-[160vh] lg:min-h-[180vh]"
      >
        <div
          ref={stickyRef}
          data-testid="journey-sticky"
          data-active-step={activeIndex}
          className="sticky top-[4.5rem] py-2 md:top-[5.5rem] md:py-4"
        >
          {/* Heading + live scroll step counter */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="lg:max-w-2xl">
              <Reveal>
                <h2 className="text-display">{t.journey.title}</h2>
              </Reveal>
              <p className="text-meta mt-2 text-soft-ink/80">{t.journey.hint}</p>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span
                className="font-hand hidden text-ember-deep/90 sm:inline"
                aria-hidden="true"
              >
                {active.note}
              </span>
              <span
                data-testid="journey-counter"
                className="rounded-full border border-sand-line bg-paper px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.12em] text-ink"
              >
                {active.number} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Desktop 4-step runway with clean sliding highlighter */}
          <div className="relative mt-10 hidden lg:block">
            <div className="relative -mx-2.5">
              {/* Sliding highlighter plate behind the active card */}
              <div
                aria-hidden="true"
                data-testid="journey-highlighter"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 px-2.5 transition-transform duration-300 ease-in-out motion-reduce:transition-none"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
              >
                <div className="h-full w-full rounded-[24px] border border-ember/55 bg-paper shadow-[0_22px_50px_-24px_oklch(21%_0.025_155/0.24)]" />
              </div>

              <ol className="relative z-10 grid grid-cols-4" aria-label={t.journey.listAria}>
                {steps.map((step, i) => {
                  const isActive = i === activeIndex;
                  const isVisited = i < activeIndex;

                  return (
                    <li key={step.number} className="px-2.5">
                      <button
                        type="button"
                        data-journey-step={i}
                        onClick={() => jumpToStep(i)}
                        onKeyDown={(e) => handleStepKeyDown(e, i)}
                        aria-current={isActive ? "step" : undefined}
                        aria-pressed={isActive}
                        className={`press-item group flex h-full w-full cursor-pointer flex-col justify-between rounded-[24px] p-6 text-left motion-reduce:transform-none ${
                          isActive
                            ? "-translate-y-1 opacity-100"
                            : isVisited
                              ? "translate-y-0 opacity-85 hover:opacity-100"
                              : "translate-y-0.5 opacity-60 hover:opacity-90"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`flex size-11 items-center justify-center rounded-full border font-display text-sm font-bold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-in-out motion-reduce:transform-none ${
                                isActive
                                  ? "scale-105 border-ember bg-ember text-ink shadow-[0_8px_20px_-6px_oklch(70%_0.16_48/0.6)]"
                                  : isVisited
                                    ? "border-ember/60 bg-parchment text-ember-deep"
                                    : "border-moss/35 bg-parchment-deep text-soft-ink group-hover:border-moss"
                              }`}
                            >
                              {step.number}
                            </span>
                            <span
                              className={`text-meta font-display font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                                isActive
                                  ? "text-ember-deep"
                                  : isVisited
                                    ? "text-moss"
                                    : "text-soft-ink/45"
                              }`}
                            >
                              {isActive
                                ? t.journey.activeLabel
                                : isVisited
                                  ? t.journey.doneLabel
                                  : t.journey.nextLabel}
                            </span>
                          </div>

                          <h3
                            className={`text-h3 mt-6 transition-colors duration-200 ${
                              isActive ? "text-ink" : "text-ink/85"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-soft-ink">
                            {step.copy}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Mobile & tablet stacked step cards with live highlighter (no rail clutter) */}
          <div className="mt-5 lg:hidden">
            <ol className="space-y-2" aria-label={t.journey.listAria}>
              {steps.map((step, i) => {
                const isActive = i === activeIndex;
                const isVisited = i < activeIndex;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      data-journey-step-mobile={i}
                      onClick={() => jumpToStep(i)}
                      onKeyDown={(e) => handleStepKeyDown(e, i)}
                      aria-current={isActive ? "step" : undefined}
                      aria-pressed={isActive}
                      className={`press-item min-h-[44px] w-full cursor-pointer rounded-[16px] border px-3.5 py-2.5 text-left motion-reduce:transform-none ${
                        isActive
                          ? "translate-x-1 border-ember/60 bg-paper opacity-100 shadow-[0_14px_30px_-18px_oklch(21%_0.025_155/0.24)]"
                          : isVisited
                            ? "border-sand-line/80 bg-parchment/70 opacity-85"
                            : "border-sand-line/60 bg-parchment/45 opacity-65"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border font-display text-xs font-bold transition-colors duration-200 ${
                            isActive
                              ? "border-ember bg-ember text-ink"
                              : isVisited
                                ? "border-ember/60 bg-parchment text-ember-deep"
                                : "border-moss/35 bg-parchment-deep text-soft-ink"
                          }`}
                        >
                          {step.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-[15px] font-semibold leading-snug text-ink">
                              {step.title}
                            </h3>
                            {isActive && (
                              <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-ember-deep">
                                {t.journey.activeLabel}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-0.5 text-sm leading-relaxed text-soft-ink ${
                              isActive ? "line-clamp-none" : "line-clamp-2"
                            }`}
                          >
                            {step.copy}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Active step spotlight callout + action */}
          <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-sand-line pt-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 sm:pt-6">
            <div key={active.number} className="detail-swap max-w-2xl" aria-live="polite">
              <p className="font-display text-[15px] font-semibold leading-snug text-ink sm:text-base">
                <span className="mr-2 text-ember-deep">{active.number}.</span>
                {active.detail}
              </p>
            </div>
            <a href="#enquire" className="link-trail shrink-0 text-ember-deep">
              {t.journey.cta}
              <ArrowRight size={18} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
