import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { defaultWhatsappMessage, navLinks, whatsappUrl } from "../data/site";

/**
 * Fixed nav over the hero. Transparent at top; ink at ~85% with a
 * 10px blur once scrolled (functional legibility, the one allowed blur).
 * Mobile opens an accessible drawer with focus trap.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus trap + Escape + scroll lock while the drawer is open.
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
        'a[href], button:not([disabled])'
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

  return (
    <header
      className={`t-dark fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-out ${
        scrolled
          ? "border-b border-parchment/10 bg-ink/85 backdrop-blur-[10px]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
        {/* Wordmark: simple type lockup until a real logo exists */}
        <a
          href="#top"
          className="font-display text-lg font-bold leading-none tracking-tight text-parchment"
          aria-label="Tangatanga Trails, back to top"
        >
          Tangatanga<span className="ml-1.5 font-semibold italic text-ember">Trails</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-sm font-medium text-parchment/80 transition-colors duration-200 ease-out hover:text-ember"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href="#enquire" className="btn btn-ember px-4 py-2 text-xs md:px-5 md:py-2.5 md:text-sm">
            Plan My Safari
          </a>
          <button
            ref={triggerRef}
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-parchment transition-colors duration-200 ease-out hover:bg-parchment/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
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
        className={`drawer-panel t-dark fixed inset-y-0 right-0 z-[70] flex w-[84%] max-w-sm flex-col bg-ink px-7 pb-8 pt-6 outline-none lg:hidden ${
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold tracking-tight text-parchment">
            Tangatanga<span className="ml-1.5 font-semibold italic text-ember">Trails</span>
          </span>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full text-parchment transition-colors duration-200 ease-out hover:bg-parchment/10"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X size={22} weight="bold" />
          </button>
        </div>

        <p className="eyebrow mt-10 text-parchment/50">Wander with us</p>
        <nav className="mt-4 flex flex-col" aria-label="Mobile">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-parchment/10 py-4 font-display text-2xl font-semibold text-parchment transition-colors duration-200 ease-out hover:text-ember"
              style={{ transitionDelay: `${i * 20}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="btn btn-ember px-6 py-3.5 text-base"
          >
            Plan My Safari
          </a>
          <a
            href={whatsappUrl(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn btn-outline-light px-6 py-3.5 text-base"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
