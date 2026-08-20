import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowRight, EnvelopeSimple, Minus, Plus, WhatsappLogo } from "@phosphor-icons/react";
import { destinations } from "../data/destinations";
import { site, whatsappUrl } from "../data/site";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type EnquiryFormProps = {
  /** Destination pre-selected from the destinations strip or footer. */
  presetDestination: string;
};

const tripTypes = ["Day safari", "Multi-day", "Custom"] as const;
type TripType = (typeof tripTypes)[number];

const today = new Date().toISOString().slice(0, 10);

/**
 * The enquiry. A real form section (never a modal) that compiles the
 * answers into a pre-filled WhatsApp message. No backend required.
 */
export default function EnquiryForm({ presetDestination }: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [flexible, setFlexible] = useState(false);
  const [groupSize, setGroupSize] = useState(2);
  const [tripType, setTripType] = useState<TripType>("Multi-day");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (presetDestination) setDestination(presetDestination);
  }, [presetDestination]);

  const compiled = useMemo(() => {
    const dates = flexible
      ? "Flexible (we can suggest the best season)"
      : `${dateFrom || "to be confirmed"} to ${dateTo || "to be confirmed"}`;
    return [
      "Hello Tangatanga Trails! I would like to plan a safari.",
      "",
      `Name: ${name || "-"}`,
      `Phone / WhatsApp: ${phone || "-"}`,
      `Destination: ${destination || "Not sure yet"}`,
      `Dates: ${dates}`,
      `Group size: ${groupSize}`,
      `Trip type: ${tripType}`,
      message ? `Notes: ${message}` : "",
    ]
      .filter((line) => line !== "")
      .join("\n");
  }, [name, phone, destination, dateFrom, dateTo, flexible, groupSize, tripType, message]);

  const mailtoHref = useMemo(
    () =>
      `mailto:${site.email}?subject=${encodeURIComponent(
        `Safari enquiry from ${name || "the website"}`
      )}&body=${encodeURIComponent(compiled)}`,
    [compiled, name]
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = { name: name.trim().length === 0, phone: phone.trim().length === 0 };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) {
      setStatus("Please add your name and WhatsApp number so we know who to ask for.");
      return;
    }
    window.open(whatsappUrl(compiled), "_blank", "noopener,noreferrer");
    setStatus("Your WhatsApp chat is opening with everything filled in. Karibu!");
  };

  return (
    <section id="enquire" className="relative bg-parchment py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: the invitation */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Plan My Safari</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-display mt-6">
              Your safari starts with a <em className="italic">conversation</em>.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-body mt-6 max-w-md text-soft-ink">
              Tell us where you want to go, when, and what you want to experience. Your answers
              open straight into a WhatsApp chat with Tangatanga Trails.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-10 max-w-md rounded-[18px] border border-sand-line bg-parchment-deep p-6 md:p-7">
              <p className="font-display text-base font-semibold">Prefer to skip the form?</p>
              <p className="text-meta mt-1.5 text-soft-ink">
                Message us first, no commitment. You talk to Tangatanga directly.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={whatsappUrl("Hello Tangatanga Trails, I would like to enquire about planning a safari.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark px-5 py-2.5 text-sm"
                >
                  <WhatsappLogo size={17} weight="fill" className="text-moss" />
                  WhatsApp {site.whatsappDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-outline-dark px-5 py-2.5 text-sm">
                  <EnvelopeSimple size={17} weight="bold" className="text-moss" />
                  {site.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: the form */}
        <Reveal delay={120} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-sand-line bg-paper p-6 shadow-[0_30px_70px_-40px_oklch(21%_0.025_155/0.4)] sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-name" className="field-label">
                  Full name
                </label>
                <input
                  id="enq-name"
                  type="text"
                  autoComplete="name"
                  className="field"
                  placeholder="Amina Wanjiru"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={errors.name || undefined}
                  aria-describedby={errors.name ? "enq-name-error" : undefined}
                />
                {errors.name && (
                  <p id="enq-name-error" className="text-meta mt-1.5 text-ember-deep">
                    We need a name for the conversation.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-phone" className="field-label">
                  Phone / WhatsApp number
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  autoComplete="tel"
                  className="field"
                  placeholder="+254 712 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={errors.phone || undefined}
                  aria-describedby={errors.phone ? "enq-phone-error" : undefined}
                />
                {errors.phone && (
                  <p id="enq-phone-error" className="text-meta mt-1.5 text-ember-deep">
                    Add a number so the chat lands somewhere.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-destination" className="field-label">
                  Preferred destination
                </label>
                <select
                  id="enq-destination"
                  className="field"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">Not sure yet, surprise us</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="field-label">Trip type</legend>
                <div className="flex rounded-[10px] border border-sand-line bg-paper p-1">
                  {tripTypes.map((t) => (
                    <label
                      key={t}
                      className={`flex flex-1 cursor-pointer items-center justify-center rounded-[7px] px-2 py-2 font-display text-[13px] font-semibold transition-[background-color,color] duration-200 ease-out sm:text-sm ${
                        tripType === t ? "bg-ink text-parchment" : "text-soft-ink hover:bg-parchment-deep"
                      }`}
                    >
                      <input
                        type="radio"
                        name="trip-type"
                        value={t}
                        checked={tripType === t}
                        onChange={() => setTripType(t)}
                        className="sr-only"
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="field-label mb-0">Travel dates</span>
                  <label className="flex cursor-pointer select-none items-center gap-2.5">
                    <span
                      className={`relative h-6 w-11 rounded-full transition-colors duration-200 ease-out ${
                        flexible ? "bg-ember" : "bg-sand-line"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`absolute top-0.5 size-5 rounded-full bg-paper shadow transition-[left] duration-200 ease-out ${
                          flexible ? "left-[1.4rem]" : "left-0.5"
                        }`}
                      />
                    </span>
                    <input
                      type="checkbox"
                      checked={flexible}
                      onChange={(e) => setFlexible(e.target.checked)}
                      className="sr-only"
                    />
                    <span className="text-meta text-soft-ink">My dates are flexible</span>
                  </label>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="enq-from" className="sr-only">
                      Travel dates, from
                    </label>
                    <input
                      id="enq-from"
                      type="date"
                      min={today}
                      className="field"
                      value={dateFrom}
                      disabled={flexible}
                      onChange={(e) => setDateFrom(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-to" className="sr-only">
                      Travel dates, to
                    </label>
                    <input
                      id="enq-to"
                      type="date"
                      min={dateFrom || today}
                      className="field"
                      value={dateTo}
                      disabled={flexible}
                      onChange={(e) => setDateTo(e.target.value)}
                    />
                  </div>
                </div>
                {flexible && (
                  <p className="text-meta mt-2 text-moss">
                    No problem. We will suggest the best season for your route.
                  </p>
                )}
              </div>

              <div>
                <span className="field-label" id="enq-group-label">
                  Group size
                </span>
                <div
                  className="flex items-center justify-between rounded-[10px] border border-sand-line bg-paper px-2 py-1.5"
                  role="group"
                  aria-labelledby="enq-group-label"
                >
                  <button
                    type="button"
                    onClick={() => setGroupSize((n) => Math.max(1, n - 1))}
                    className="flex size-9 items-center justify-center rounded-full text-ink transition-[background-color,color] duration-200 ease-out hover:bg-parchment-deep"
                    aria-label="Decrease group size"
                  >
                    <Minus size={16} weight="bold" />
                  </button>
                  <span className="font-display text-lg font-semibold" aria-live="polite">
                    {groupSize} {groupSize === 1 ? "traveler" : "travelers"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGroupSize((n) => Math.min(16, n + 1))}
                    className="flex size-9 items-center justify-center rounded-full text-ink transition-[background-color,color] duration-200 ease-out hover:bg-parchment-deep"
                    aria-label="Increase group size"
                  >
                    <Plus size={16} weight="bold" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="enq-message" className="field-label">
                  Anything else? <span className="font-normal text-soft-ink/70">(optional)</span>
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  className="field resize-y"
                  placeholder="Birthdays, photography, birding, a proposal in the bush. We have heard it all and love it all."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-sand-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <button type="submit" className="btn btn-ember w-full px-7 py-3.5 text-base sm:w-auto">
                  Send via WhatsApp
                  <ArrowRight size={18} weight="bold" />
                </button>
                <p className="text-meta mt-3 text-soft-ink/85" role="status" aria-live="polite">
                  {status || "Opens WhatsApp with your details already written in."}
                </p>
              </div>
              <a
                href={mailtoHref}
                className="link-trail self-start text-sm text-ember-deep sm:self-center"
              >
                <EnvelopeSimple size={16} weight="bold" />
                Or email us instead
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
