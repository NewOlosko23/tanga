import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const INTRO_IMAGE =
  "https://image.qwenlm.ai/generated-images/29d99fb8-17db-4072-a9d4-6160a7b49c6a/_result.png";

const facts = [
  { label: "Based in Kenya", note: "planned from the source" },
  { label: "Small groups by design", note: "the bush stays quiet" },
  { label: "WhatsApp-first planning", note: "talk to a person, not a form" },
];

/**
 * Editorial introduction. The photograph overlaps the text column
 * rather than sitting in a plain two-column split.
 */
export default function Introduction() {
  return (
    <section id="experience" className="relative overflow-hidden bg-parchment py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 lg:pr-10">
          <Reveal>
            <Eyebrow>The Tangatanga Experience</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-display mt-6">
              Wild Kenya, planned around <em className="italic">the traveler</em>.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-body mt-7 max-w-xl text-soft-ink">
              Tangatanga Trails is a Kenya-based safari and wildlife travel operator. We plan game
              drives, golden-hour safaris, and cultural visits around your dates, your interests,
              and your pace, then look after the details so you can stay in the moment.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="text-body mt-5 max-w-xl text-soft-ink">
              No fixed templates, no rush. Just the wild, arranged thoughtfully, one trip at a
              time.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <ul className="mt-9 max-w-md divide-y divide-sand-line border-y border-sand-line">
              {facts.map((f) => (
                <li key={f.label} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span className="flex items-center gap-3 font-display text-[15px] font-semibold">
                    <span className="size-[7px] shrink-0 rounded-full bg-ember" aria-hidden="true" />
                    {f.label}
                  </span>
                  <span className="text-meta text-soft-ink/80">{f.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal delay={150} className="relative">
            {/* Offset frame behind the photograph */}
            <div
              className="absolute -right-4 -top-4 hidden h-full w-full rounded-[28px] border border-sand-line sm:block"
              aria-hidden="true"
            />
            <div className="img-zoom relative overflow-hidden rounded-[28px] shadow-[0_24px_60px_-30px_oklch(21%_0.025_155/0.45)]">
              <img
                src={INTRO_IMAGE}
                alt="An open-roof safari Land Cruiser driving a red dirt road through golden Kenyan bushland."
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Overlapping welcome note */}
            <div className="absolute -bottom-6 -left-3 rounded-[18px] bg-ink px-6 py-5 text-parchment shadow-lg sm:-left-8">
              <p className="font-hand text-ember">Karibu Kenya.</p>
              <p className="text-meta mt-1 text-parchment/75">You are welcome here.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
