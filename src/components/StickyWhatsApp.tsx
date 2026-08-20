import { useEffect, useState } from "react";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react";
import { defaultWhatsappMessage, whatsappUrl } from "../data/site";

/**
 * Slim mobile-only action bar that fades in after a short scroll,
 * keeping both conversion paths one tap away on phones.
 */
export default function StickyWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky-wa fixed inset-x-0 bottom-0 z-40 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <div
        className="mx-3 mb-3 flex items-center gap-2.5 rounded-[18px] border border-parchment/10 bg-ink/95 p-2.5 shadow-[0_16px_40px_-16px_oklch(21%_0.025_155/0.7)]"
        style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
      >
        <a href="#enquire" className="btn btn-ember flex-1 px-4 py-3 text-sm">
          Plan My Safari
          <ArrowRight size={16} weight="bold" />
        </a>
        <a
          href={whatsappUrl(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Tangatanga Trails on WhatsApp"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-parchment/25 text-ember transition-colors duration-200 ease-out hover:border-ember"
        >
          <WhatsappLogo size={20} weight="fill" />
        </a>
      </div>
    </div>
  );
}
