import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { destinations } from "../data/destinations";
import {
  calculateDestinationScrollState,
  getScrollYForDestination,
} from "../utils/destinationScroll";
import Reveal from "./Reveal";
import SafariImage from "./SafariImage";

type DestinationsStripProps = {
  selected: string;
  onSelect: (destinationId: string) => void;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Scroll-triggered Kenyan destinations trail.
 * As the user scrolls through the section runway, the sticky showcase
 * steps sequentially from 01 Maasai Mara through 07 Diani and the Coast.
 * Clicking a waypoint or mobile chip smoothly jumps to that stop.
 */
export default function DestinationsStrip({ selected, onSelect }: DestinationsStripProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = destinations.findIndex((d) => d.id === selected);
    return idx >= 0 ? idx : 0;
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const chipRowRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  activeIndexRef.current = activeIndex;

  const active = destinations[activeIndex];
  const activeLocalized = t.destinationsSection.items[active.id];

  // Keep mobile chip row centered on whichever destination becomes active on scroll.
  useEffect(() => {
    const row = chipRowRef.current;
    const chip = row?.children[activeIndex] as HTMLElement | undefined;
    if (row && chip) {
      const target = chip.offsetLeft - (row.clientWidth - chip.clientWidth) / 2;
      row.scrollTo({ left: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }, [activeIndex]);

  // Drive activeIndex and trail progress from vertical scroll through the runway.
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
      if (!stickyRef.current) return 76;
      const top = Number.parseFloat(getComputedStyle(stickyRef.current).top);
      return Number.isFinite(top) ? top : 76;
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
      const state = calculateDestinationScrollState(
        window.scrollY,
        runwayTop,
        runway.offsetHeight,
        sticky.offsetHeight,
        getStickyTopOffset(),
        destinations.length
      );

      setScrollProgress(state.progress);
      if (state.activeIndex !== activeIndexRef.current) {
        activeIndexRef.current = state.activeIndex;
        setActiveIndex(state.activeIndex);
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
  }, []);

  // Clicking a waypoint or chip jumps the runway to that destination's stop.
  const jumpToDestination = (index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky) return;

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const parsedTop = Number.parseFloat(getComputedStyle(sticky).top);
    const stickyTopOffset = Number.isFinite(parsedTop) ? parsedTop : 76;

    const targetY = getScrollYForDestination(
      index,
      runwayTop,
      runway.offsetHeight,
      sticky.offsetHeight,
      stickyTopOffset,
      destinations.length
    );

    const stateAtTarget = calculateDestinationScrollState(
      targetY,
      runwayTop,
      runway.offsetHeight,
      sticky.offsetHeight,
      stickyTopOffset,
      destinations.length
    );
    setScrollProgress(stateAtTarget.progress);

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

  const handleStopKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      jumpToDestination((index + 1) % destinations.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      jumpToDestination((index - 1 + destinations.length) % destinations.length);
    }
  };

  const handlePlan = () => {
    onSelect(active.id);
    document.getElementById("enquire")?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section id="destinations" className="relative bg-parchment py-16 md:py-24">
      {/* Heading scrolls normally so the user reads the title before selection switching starts */}
      <div className="container-x mb-10 md:mb-14">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-display">{t.destinationsSection.title}</h2>
            </Reveal>
          </div>
          <Reveal delay={30}>
            <div className="flex items-end justify-between gap-6 lg:justify-end">
              <p className="text-body text-soft-ink lg:max-w-md lg:text-right">
                {t.destinationsSection.subtitle}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={runwayRef}
        data-testid="destinations-runway"
        className="container-x relative min-h-[250vh] lg:min-h-[320vh]"
      >
        <div
          ref={stickyRef}
          data-testid="destinations-sticky"
          className="sticky top-[5rem] py-2 md:top-[6rem] md:py-4"
        >
          {/* Manifest + live photograph */}
          <div className="grid gap-6 lg:grid-cols-5 lg:gap-10">
            {/* The trail manifest */}
            <div className="order-2 min-w-0 lg:order-1 lg:col-span-2">
              {/* Desktop: numbered waypoints on a vertical dashed trail */}
              <ol className="relative hidden lg:block" aria-label={t.destinationsSection.listAria}>
                <span
                  className="absolute bottom-6 left-[19px] top-6 w-px border-l border-dashed border-moss/45"
                  aria-hidden="true"
                />
                {/* Live ember scroll progress along the trail */}
                <span
                  className="absolute left-[18px] top-6 w-[2px] origin-top rounded-full bg-ember transition-transform duration-150 ease-out"
                  style={{
                    height: "calc(100% - 3rem)",
                    transform: `scaleY(${scrollProgress})`,
                  }}
                  aria-hidden="true"
                />
                {destinations.map((d, i) => {
                  const isActive = i === activeIndex;
                  const isVisited = i < activeIndex;
                  const localized = t.destinationsSection.items[d.id];
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        data-destination-index={i}
                        onClick={() => jumpToDestination(i)}
                        onKeyDown={(e) => handleStopKeyDown(e, i)}
                        aria-pressed={isActive}
                        className={`press-item group relative -mx-3 flex min-h-[44px] w-[calc(100%+1.5rem)] cursor-pointer items-center gap-4 rounded-[10px] px-3 py-3 text-left ${
                          isActive ? "bg-parchment-deep" : "hover:bg-parchment-deep/60"
                        }`}
                      >
                        <span
                          className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border font-display text-[11px] font-bold tracking-wide transition-[background-color,border-color,color] duration-200 ease-out ${
                            isActive
                              ? "border-ember bg-ember text-ink"
                              : isVisited
                                ? "border-ember/60 bg-parchment text-ember-deep"
                                : "border-sand-line bg-parchment text-soft-ink group-hover:border-moss group-hover:text-ink"
                          }`}
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block font-display text-lg font-semibold leading-tight transition-colors duration-200 ease-out ${
                              isActive ? "text-ink" : "text-soft-ink group-hover:text-ink"
                            }`}
                          >
                            {localized.name}
                          </span>
                          <span
                            className={`text-meta block truncate transition-colors duration-200 ease-out ${
                              isActive ? "text-ember-deep" : "text-soft-ink/65"
                            }`}
                          >
                            {localized.note}
                          </span>
                        </span>
                        {isActive && (
                          <MapPin
                            size={18}
                            weight="fill"
                            className="shrink-0 text-ember"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Mobile: swipeable chip row, synced to scroll */}
              <div className="relative lg:hidden">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-parchment to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-parchment to-transparent"
                  aria-hidden="true"
                />
                <div
                  ref={chipRowRef}
                  className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
                  role="listbox"
                  aria-label={t.destinationsSection.listAria}
                >
                  {destinations.map((d, i) => {
                    const isActive = i === activeIndex;
                    const localized = t.destinationsSection.items[d.id];
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => jumpToDestination(i)}
                        onKeyDown={(e) => handleStopKeyDown(e, i)}
                        className={`press-item inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-4 py-2 font-display text-sm font-semibold ${
                          isActive
                            ? "border-ember-deep bg-ember text-ink"
                            : "border-sand-line bg-paper text-soft-ink"
                        }`}
                      >
                        {localized.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-meta mt-4 text-soft-ink/80 lg:mt-6" aria-live="polite">
                {selected === active.id
                  ? `${t.destinationsSection.selectedPrefix ? `${t.destinationsSection.selectedPrefix} ` : ""}${activeLocalized.name} ${t.destinationsSection.selectedSuffix}`
                  : t.destinationsSection.defaultHint}
              </p>
            </div>

            {/* The photograph panel: crossfades smoothly as scroll advances */}
            <Reveal delay={30} className="order-1 min-w-0 lg:order-2 lg:col-span-3">
              <div
                data-testid="destinations-stage"
                data-active-destination={active.id}
                className="relative min-h-[21rem] overflow-hidden rounded-[24px] bg-ink sm:aspect-[16/10] sm:min-h-0 sm:rounded-[28px] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
              >
                {destinations.map((d, i) => {
                  const isActive = i === activeIndex;
                  const localized = t.destinationsSection.items[d.id];
                  const isAdjacent = Math.abs(i - activeIndex) <= 1;
                  return (
                    <SafariImage
                      key={d.id}
                      src={d.image}
                      alt={isActive ? localized.alt : ""}
                      aria-hidden={!isActive || undefined}
                      disableLoadFade
                      surface="dark"
                      loading={isAdjacent ? "eager" : "lazy"}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[240ms] ease-out ${
                        isActive ? "opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    />
                  );
                })}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/38 to-ink/10"
                  aria-hidden="true"
                />

                {/* Counter and progress dots */}
                <div className="absolute right-5 top-5 flex flex-col items-end gap-3 sm:right-6 sm:top-6">
                  <span className="rounded-full bg-ink/60 px-3.5 py-1.5 font-display text-xs font-semibold tracking-[0.12em] text-parchment">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(destinations.length).padStart(2, "0")}
                  </span>
                  <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                    {destinations.map((d, i) => (
                      <span
                        key={d.id}
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out ${
                          i === activeIndex ? "w-6 bg-ember" : "w-1.5 bg-parchment/45"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Handwritten label */}
                <p className="font-hand absolute right-[8%] top-[20%] hidden -rotate-2 text-parchment/85 md:block">
                  {activeLocalized.name.toLowerCase()}.
                </p>

                {/* Place summary, brief description, and the CTA */}
                <div
                  key={active.id}
                  className="t-dark detail-swap absolute inset-x-0 bottom-0 flex flex-col gap-3.5 p-5 sm:flex-row sm:items-end sm:justify-between sm:gap-5 sm:p-8"
                >
                  <div className="min-w-0">
                    <p className="text-meta text-ember">{activeLocalized.note}</p>
                    <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-parchment sm:text-3xl">
                      {activeLocalized.name}
                    </h3>
                    <p
                      data-testid="active-destination-description"
                      className="mt-1.5 max-w-md text-xs leading-relaxed text-parchment/85 line-clamp-2 sm:text-sm sm:line-clamp-none"
                    >
                      {activeLocalized.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePlan}
                    className="btn btn-ember detail-swap-support w-fit shrink-0 px-5 py-2.5 text-sm sm:px-6 sm:py-3"
                  >
                    {t.destinationsSection.planAround} {activeLocalized.name}
                    <ArrowRight size={16} weight="bold" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
