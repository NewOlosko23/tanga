import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react";
import { defaultWhatsappMessage, whatsappUrl } from "../data/site";
import Reveal from "./Reveal";

const BACKDROP_IMAGE =
  "https://image.qwenlm.ai/generated-images/f4c1a9e6-9b77-4b80-b1c7-c818db987d92/_result.png";

/**
 * Closing dark band: the secondary standalone WhatsApp CTA,
 * one tap away from anywhere on the page.
 */
export default function FinalCTA() {
  return (
    <section className="t-dark relative overflow-hidden bg-ink">
      <img
        src={BACKDROP_IMAGE}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />

      <div className="container-x relative flex flex-col gap-10 py-20 md:flex-row md:items-center md:justify-between md:py-24">
        <div className="max-w-xl">
          <Reveal>
            <h2 className="text-display text-parchment">
              Prefer to talk it <em className="italic text-ember">through</em>?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-body mt-5 text-parchment/80">
              Send a message and the conversation starts there. No waiting on hold, no talking to
              strangers. Just you, Tangatanga, and the open road.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="flex flex-col gap-3.5 sm:flex-row md:flex-col lg:flex-row">
            <a
              href={whatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ember px-7 py-3.5 text-base"
            >
              <WhatsappLogo size={19} weight="fill" />
              WhatsApp Tangatanga Trails
            </a>
            <a href="#enquire" className="btn btn-outline-light px-7 py-3.5 text-base">
              Plan My Safari
              <ArrowRight size={18} weight="bold" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
