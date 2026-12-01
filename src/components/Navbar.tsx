import { useEffect, useRef, useState } from "react";
import { CaretDown, Check, Globe, List, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { site, whatsappUrl } from "../data/site";
import { getHeaderPillState } from "../utils/headerMorph";
import { LANGUAGE_OPTIONS, getLanguageOption, type LanguageCode } from "../utils/i18n";
import { scrollToCleanHome } from "../utils/navigation";

/**
 * Fixed nav over the hero. Full-width and transparent at the top of the page,
 * then smoothly morphs into a centered floating pill as the user scrolls down,
 * and morphs back when returning to the top.
 * Includes a compact language toggle (EN, FR, SW, DE, ES) and mobile drawer.
 */
export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isPill, setIsPill] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const langWrapRef = useRef<HTMLDivElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);

  const currentLang = getLanguageOption(language);

  const localizedLinks = [
    { label: t.nav.links.safaris, href: "#safaris" },
    { label: t.nav.links.destinations, href: "#destinations" },
    { label: t.nav.links.experiences, href: "#experience" },
    { label: t.nav.links.about, href: "#why" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setIsPill((prev) => getHeaderPillState(window.scrollY, prev));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close language dropdown on outside click or Escape.
  useEffect(() => {
    if (!langOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (langWrapRef.current && !langWrapRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        langTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  // Focus trap + Escape + scroll lock while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (!nodes || nodes.length === 0) return;
      const list = Array.from(nodes);
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [open]);

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setLangOpen(false);
  };

  return (
    <>
      <header className="t-dark pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
        <div
          data-testid="navbar-shell"
          data-pill={isPill ? "true" : "false"}
          className={`pointer-events-auto flex w-full items-center justify-between gap-3 border transition-[max-width,margin,padding,height,border-radius,background-color,border-color,box-shadow] duration-300 ease-in-out motion-reduce:transition-[background-color,border-color] motion-reduce:duration-150 ${
            isPill
              ? "mx-2.5 mt-3 h-14 max-w-[68rem] rounded-full border-parchment/15 bg-ink/88 px-3.5 shadow-[0_18px_40px_-16px_oklch(12%_0.025_155/0.85)] backdrop-blur-[12px] sm:mx-5 sm:px-6 md:mt-4"
              : "mx-0 mt-0 h-16 max-w-[88rem] rounded-none border-transparent bg-transparent px-4 shadow-none sm:px-6 md:h-[4.5rem] lg:px-8 xl:px-10"
          }`}
        >
          {/* Wordmark: simple type lockup until a real logo exists */}
          <a
            href="/"
            onClick={scrollToCleanHome}
            className="press-item shrink-0 font-display text-lg font-bold leading-none tracking-tight text-parchment"
            aria-label={t.nav.backToTopAria}
          >
            Tangatanga<span className="ml-1.5 text-ember">Trails</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {localizedLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="press-item font-display text-sm font-medium whitespace-nowrap text-parchment/85 hover:text-ember"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Compact general language selector (EN / FR / SW / DE / ES) */}
            <div ref={langWrapRef} className="relative">
              <button
                ref={langTriggerRef}
                type="button"
                data-testid="language-toggle"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={`${t.nav.languageSelectAria}: ${currentLang.label}`}
                onClick={() => setLangOpen((v) => !v)}
                className={`press-item inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 font-display text-xs font-semibold tracking-wide text-parchment hover:border-ember/70 hover:bg-parchment/10 sm:px-3 ${
                  langOpen
                    ? "border-ember/70 bg-parchment/12 text-ember"
                    : "border-parchment/20 bg-ink/45"
                }`}
              >
                <Globe size={15} weight="bold" className="text-ember" aria-hidden="true" />
                <span>{currentLang.short}</span>
                <CaretDown
                  size={12}
                  weight="bold"
                  className={`text-parchment/70 transition-transform duration-200 ease-in-out ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                role="listbox"
                aria-label={t.nav.languageSelectAria}
                aria-hidden={!langOpen}
                data-testid="language-menu"
                data-open={langOpen ? "true" : "false"}
                className="motion-dropdown absolute right-0 top-[calc(100%+0.55rem)] z-50 w-44 overflow-hidden rounded-[16px] border border-parchment/15 bg-ink/96 p-1.5 shadow-[0_22px_50px_-14px_oklch(8%_0.025_155/0.92)] backdrop-blur-md"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isSelected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      tabIndex={langOpen ? 0 : -1}
                      data-lang-option={opt.code}
                      aria-selected={isSelected}
                      onClick={() => handleSelectLanguage(opt.code)}
                      className={`press-item flex w-full items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-left font-display text-sm ${
                        isSelected
                          ? "bg-parchment/12 font-semibold text-ember"
                          : "text-parchment/85 hover:bg-parchment/8 hover:text-parchment"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-6 text-xs font-bold tracking-wider opacity-75">
                          {opt.short}
                        </span>
                        <span>{opt.label}</span>
                      </span>
                      {isSelected && <Check size={14} weight="bold" className="text-ember" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href={site.telHref}
              data-testid="navbar-phone-link"
              aria-label={t.nav.callAria}
              title={site.whatsappDisplay}
              className="press-item hidden size-9 items-center justify-center rounded-full border border-parchment/20 bg-ink/45 text-parchment hover:border-ember/70 hover:bg-parchment/10 hover:text-ember lg:inline-flex"
            >
              <Phone size={16} weight="bold" aria-hidden="true" />
            </a>

            {isPill && (
              <a
                href="#enquire"
                data-testid="navbar-plan-cta"
                className="btn btn-ember detail-swap hidden px-4 py-2 text-xs whitespace-nowrap md:inline-flex md:px-5 md:py-2.5 md:text-sm"
              >
                {t.nav.planSafari}
              </a>
            )}
            <button
              ref={triggerRef}
              type="button"
              className="press-item relative flex size-10 items-center justify-center rounded-full text-parchment hover:bg-parchment/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative size-[22px]" aria-hidden="true">
                <List
                  size={22}
                  weight="bold"
                  data-active={!open ? "true" : "false"}
                  className="icon-morph absolute inset-0"
                />
                <X
                  size={22}
                  weight="bold"
                  data-active={open ? "true" : "false"}
                  className="icon-morph absolute inset-0"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer (sibling of header so backdrop-blur on the pill never clips fixed positioning) */}
      <div
        data-open={open ? "true" : "false"}
        className={`drawer-backdrop fixed inset-0 z-[60] bg-ink/60 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open ? "true" : "false"}
        className={`drawer-panel t-dark fixed inset-y-0 right-0 z-[70] flex w-[84%] max-w-sm flex-col overflow-y-auto bg-ink px-7 pb-8 pt-6 outline-none lg:hidden ${
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold tracking-tight text-parchment">
            Tangatanga<span className="ml-1.5 text-ember">Trails</span>
          </span>
          <button
            type="button"
            className="press-item flex size-10 items-center justify-center rounded-full text-parchment hover:bg-parchment/10"
            aria-label={t.nav.closeMenu}
            onClick={() => setOpen(false)}
          >
            <X size={22} weight="bold" />
          </button>
        </div>

        <p className="eyebrow mt-8 text-parchment/50">{t.nav.drawerEyebrow}</p>
        <nav className="mt-4 flex flex-col" aria-label="Mobile">
          {localizedLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="press-item border-b border-parchment/10 py-4 font-display text-2xl font-semibold text-parchment hover:text-ember"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Quick mobile language switcher */}
        <div className="mt-6">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-parchment/55">
            {t.nav.languageLabel}
          </p>
          <div
            className="mt-2.5 grid grid-cols-5 gap-1.5 rounded-[12px] border border-parchment/15 bg-parchment/5 p-1"
            role="group"
            aria-label={t.nav.languageSelectAria}
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  data-mobile-lang={opt.code}
                  aria-pressed={isSelected}
                  onClick={() => setLanguage(opt.code)}
                  className={`press-item rounded-[8px] py-2 font-display text-xs font-bold tracking-wide ${
                    isSelected
                      ? "bg-ember text-ink"
                      : "text-parchment/80 hover:bg-parchment/10 hover:text-parchment"
                  }`}
                >
                  {opt.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-8">
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="btn btn-ember px-6 py-3.5 text-base"
          >
            {t.nav.planSafari}
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={site.telHref}
              data-testid="drawer-phone-link"
              onClick={() => setOpen(false)}
              className="press-item inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-parchment/20 px-3 py-2 font-display text-xs font-semibold text-parchment hover:border-ember hover:text-ember"
            >
              <Phone size={15} weight="bold" aria-hidden="true" />
              <span>{site.whatsappDisplay}</span>
            </a>
            <a
              href={whatsappUrl(t.site.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="drawer-whatsapp-link"
              onClick={() => setOpen(false)}
              className="press-item inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-parchment/20 px-3 py-2 font-display text-xs font-semibold text-parchment hover:border-ember hover:text-ember"
            >
              <WhatsappLogo size={15} weight="fill" className="text-ember" aria-hidden="true" />
              <span>{t.nav.chatWhatsApp}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
