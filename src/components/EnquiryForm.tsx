import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle,
  EnvelopeSimple,
  MapPinLine,
  Minus,
  Phone,
  Plus,
  WarningCircle,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { destinations, type DestinationId } from "../data/destinations";
import type { ExperienceId } from "../data/experiences";
import { site, whatsappUrl } from "../data/site";
import {
  formatWhatsappEnquiry,
  hasEnquiryErrors,
  validateEnquiryFields,
  type EnquiryValidationErrors,
} from "../utils/enquiry";
import Reveal from "./Reveal";

type EnquiryFormProps = {
  /** Destination ID pre-selected from the destinations strip or footer. */
  presetDestination: string;
  /** Optional safari experience selected from the experiences cards. */
  presetExperience?: ExperienceId | "";
  /** Clears the active experience preset chip. */
  onClearPresetExperience?: () => void;
};

const tripTypeIds = ["day", "multi", "custom"] as const;
type TripTypeId = (typeof tripTypeIds)[number];

const experienceTripTypeMap: Record<ExperienceId, TripTypeId> = {
  "big-five": "multi",
  "golden-hour": "day",
  culture: "day",
  custom: "custom",
};

const today = new Date().toISOString().slice(0, 10);

/**
 * Safari planning enquiry section. Validates input, preserves entered values,
 * guards against rapid duplicate clicks, and formats a structured WhatsApp handoff.
 */
export default function EnquiryForm({
  presetDestination,
  presetExperience = "",
  onClearPresetExperience,
}: EnquiryFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [destination, setDestination] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [flexible, setFlexible] = useState(false);
  const [groupSize, setGroupSize] = useState(2);
  const [tripType, setTripType] = useState<TripTypeId>("multi");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedState, setSubmittedState] = useState<"idle" | "error" | "success">("idle");
  const [switchDir, setSwitchDir] = useState<"idle" | "right" | "left">("idle");
  const [submitCount, setSubmitCount] = useState(0);
  const [isCooldown, setIsCooldown] = useState(false);

  const didMountSwitch = useRef(false);
  const cooldownTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!didMountSwitch.current) {
      didMountSwitch.current = true;
      return;
    }
    setSwitchDir(flexible ? "right" : "left");
  }, [flexible]);

  useEffect(() => {
    if (presetDestination) setDestination(presetDestination);
  }, [presetDestination]);

  useEffect(() => {
    if (presetExperience) {
      setTripType(experienceTripTypeMap[presetExperience]);
    }
  }, [presetExperience]);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  const compiled = useMemo(() => {
    const destLabel = destination
      ? t.destinationsSection.items[destination as DestinationId]?.name || destination
      : t.enquiry.compiledDestFallback;

    const dates = flexible
      ? t.enquiry.compiledDatesFlexible
      : dateFrom || dateTo
        ? `${dateFrom || t.enquiry.compiledDatesTbc} ${t.enquiry.compiledDatesTo} ${dateTo || t.enquiry.compiledDatesTbc}`
        : t.enquiry.compiledDatesTbc;

    const baseTripType = t.enquiry.tripTypes[tripType];
    const selectedExperienceLabel = presetExperience
      ? t.experiencesSection.items[presetExperience]?.name
      : "";
    const compiledTripType = selectedExperienceLabel
      ? `${baseTripType} (${selectedExperienceLabel})`
      : baseTripType;

    return formatWhatsappEnquiry(
      {
        intro: t.enquiry.compiledIntro,
        name: t.enquiry.compiledName,
        contact: t.enquiry.compiledPhone,
        email: t.enquiry.compiledEmail,
        destination: t.enquiry.compiledDest,
        dates: t.enquiry.compiledDates,
        group: t.enquiry.compiledGroup,
        tripType: t.enquiry.compiledType,
        notes: t.enquiry.compiledNotes,
        closing: t.enquiry.compiledClosing,
      },
      {
        name,
        phone,
        email,
        destination: destLabel,
        dates,
        groupSize,
        tripType: compiledTripType,
        notes: message,
        noneLabel: t.enquiry.compiledNotesNone,
      }
    );
  }, [
    t,
    name,
    phone,
    email,
    destination,
    dateFrom,
    dateTo,
    flexible,
    groupSize,
    tripType,
    presetExperience,
    message,
  ]);

  const compiledWhatsappHref = useMemo(() => whatsappUrl(compiled), [compiled]);

  const mailtoHref = useMemo(
    () =>
      `mailto:${site.email}?subject=${encodeURIComponent(
        `${t.enquiry.mailSubjectPrefix} ${name || t.enquiry.mailWebsiteFallback}`
      )}&body=${encodeURIComponent(compiled)}`,
    [t, compiled, name]
  );

  const clearFieldError = (field: keyof EnquiryValidationErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isCooldown) return;

    const nextErrors = validateEnquiryFields({
      name,
      phone,
      email,
      flexible,
      dateFrom,
      dateTo,
    });
    setErrors(nextErrors);

    if (hasEnquiryErrors(nextErrors)) {
      setSubmittedState("error");
      return;
    }

    setIsCooldown(true);
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      setIsCooldown(false);
      cooldownTimerRef.current = null;
    }, 1200);

    const launch = document.createElement("a");
    launch.href = compiledWhatsappHref;
    launch.target = "_blank";
    launch.rel = "noopener noreferrer";
    launch.click();

    setSubmittedState("success");
    setSubmitCount((c) => c + 1);
  };

  const statusText =
    submittedState === "error"
      ? t.enquiry.errorStatus
      : submittedState === "success"
        ? t.enquiry.successStatus
        : t.enquiry.defaultStatus;

  const phoneErrorMessage =
    errors.phone === "invalid" ? t.enquiry.phoneInvalidError : t.enquiry.phoneError;

  return (
    <section id="enquire" className="relative bg-parchment py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: the invitation and direct contact details */}
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="text-display">{t.enquiry.title}</h2>
          </Reveal>
          <Reveal delay={30}>
            <p className="text-body mt-5 text-soft-ink lg:mt-6 lg:max-w-lg">
              {t.enquiry.subtitle}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-8 rounded-[18px] border border-sand-line bg-parchment-deep p-5 sm:p-7 lg:mt-10 lg:max-w-lg">
              <p className="font-display text-base font-semibold">{t.enquiry.skipTitle}</p>
              <p className="text-meta mt-1.5 text-soft-ink">{t.enquiry.skipCopy}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl(t.site.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="enquiry-direct-whatsapp"
                  aria-label={`${t.enquiry.whatsappPrefix} ${site.whatsappDisplay}`}
                  title={`${t.enquiry.whatsappPrefix} ${site.whatsappDisplay}`}
                  className="btn btn-outline-dark size-11 shrink-0 p-0"
                >
                  <WhatsappLogo size={20} weight="fill" className="text-moss" aria-hidden="true" />
                </a>
                <a
                  href={site.telHref}
                  data-testid="enquiry-direct-phone"
                  aria-label={`${t.enquiry.callPrefix} ${site.whatsappDisplay}`}
                  title={`${t.enquiry.callPrefix} ${site.whatsappDisplay}`}
                  className="btn btn-outline-dark size-11 shrink-0 p-0"
                >
                  <Phone size={19} weight="bold" className="text-moss" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  data-testid="enquiry-direct-email"
                  className="btn btn-outline-dark min-h-[44px] px-5 py-2.5 text-sm"
                >
                  <EnvelopeSimple size={17} weight="bold" className="text-moss" aria-hidden="true" />
                  {site.email}
                </a>
              </div>
              <p className="text-meta mt-5 flex items-start gap-2 text-soft-ink/85">
                <MapPinLine size={16} weight="bold" className="mt-0.5 shrink-0 text-moss" />
                <span>{site.address}</span>
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right: the form */}
        <Reveal delay={30} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[24px] border border-sand-line bg-paper p-5 shadow-[0_30px_70px_-40px_oklch(21%_0.025_155/0.4)] sm:rounded-[28px] sm:p-9"
          >
            {presetExperience && (
              <div
                data-testid="selected-experience-banner"
                className="mb-5 flex items-center justify-between gap-3 rounded-[12px] border border-moss/35 bg-parchment-deep px-4 py-2.5"
              >
                <p className="text-meta text-ink">
                  <span className="font-semibold text-moss">
                    {t.enquiry.experienceSelectedLabel}:
                  </span>{" "}
                  <span className="font-display font-semibold">
                    {t.experiencesSection.items[presetExperience].name}
                  </span>
                </p>
                {onClearPresetExperience && (
                  <button
                    type="button"
                    onClick={onClearPresetExperience}
                    data-testid="clear-preset-experience"
                    aria-label={t.enquiry.clearExperienceAria}
                    className="press-item flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-sand-line bg-paper text-soft-ink hover:border-ember hover:text-ink"
                  >
                    <X size={14} weight="bold" />
                  </button>
                )}
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-name" className="field-label">
                  {t.enquiry.nameLabel}
                </label>
                <input
                  id="enq-name"
                  type="text"
                  autoComplete="name"
                  required
                  className="field"
                  placeholder={t.enquiry.namePlaceholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                  aria-invalid={Boolean(errors.name) || undefined}
                  aria-describedby={errors.name ? "enq-name-error" : undefined}
                />
                {errors.name && (
                  <p id="enq-name-error" className="text-meta mt-1.5 text-ember-deep">
                    {t.enquiry.nameError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-phone" className="field-label">
                  {t.enquiry.phoneLabel}
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="field"
                  placeholder="+254 701 969 194"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearFieldError("phone");
                  }}
                  aria-invalid={Boolean(errors.phone) || undefined}
                  aria-describedby={errors.phone ? "enq-phone-error" : undefined}
                />
                {errors.phone && (
                  <p id="enq-phone-error" className="text-meta mt-1.5 text-ember-deep">
                    {phoneErrorMessage}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-email" className="field-label">
                  {t.enquiry.emailLabel}{" "}
                  <span className="font-normal text-soft-ink/70">{t.enquiry.emailOptional}</span>
                </label>
                <input
                  id="enq-email"
                  type="email"
                  autoComplete="email"
                  className="field"
                  placeholder={t.enquiry.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  aria-invalid={Boolean(errors.email) || undefined}
                  aria-describedby={errors.email ? "enq-email-error" : undefined}
                />
                {errors.email && (
                  <p id="enq-email-error" className="text-meta mt-1.5 text-ember-deep">
                    {t.enquiry.emailError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enq-destination" className="field-label">
                  {t.enquiry.destinationLabel}
                </label>
                <select
                  id="enq-destination"
                  className="field"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">{t.enquiry.destinationEmptyOption}</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {t.destinationsSection.items[d.id].name}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="field-label">{t.enquiry.tripTypeLegend}</legend>
                <div className="flex rounded-[10px] border border-sand-line bg-paper p-1">
                  {tripTypeIds.map((id) => (
                    <label
                      key={id}
                      className={`press-item flex flex-1 cursor-pointer items-center justify-center rounded-[7px] px-2 py-2 text-center font-display text-[13px] font-semibold sm:text-sm ${
                        tripType === id
                          ? "bg-ink text-parchment"
                          : "text-soft-ink hover:bg-parchment-deep"
                      }`}
                    >
                      <input
                        type="radio"
                        name="trip-type"
                        value={id}
                        checked={tripType === id}
                        onChange={() => setTripType(id)}
                        className="sr-only"
                      />
                      {t.enquiry.tripTypes[id]}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <span className="field-label" id="enq-group-label">
                  {t.enquiry.groupLabel}
                </span>
                <div
                  className="flex items-center justify-between rounded-[10px] border border-sand-line bg-paper px-2 py-1.5"
                  role="group"
                  aria-labelledby="enq-group-label"
                >
                  <button
                    type="button"
                    onClick={() => setGroupSize((n) => Math.max(1, n - 1))}
                    className="press-item flex size-9 items-center justify-center rounded-full text-ink hover:bg-parchment-deep"
                    aria-label={t.enquiry.decreaseGroup}
                  >
                    <Minus size={16} weight="bold" />
                  </button>
                  <span className="font-display text-lg font-semibold" aria-live="polite">
                    {groupSize}{" "}
                    {groupSize === 1 ? t.enquiry.travelerSingular : t.enquiry.travelerPlural}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGroupSize((n) => Math.min(16, n + 1))}
                    className="press-item flex size-9 items-center justify-center rounded-full text-ink hover:bg-parchment-deep"
                    aria-label={t.enquiry.increaseGroup}
                  >
                    <Plus size={16} weight="bold" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="field-label mb-0">{t.enquiry.datesLabel}</span>
                  <label className="press-item flex cursor-pointer select-none items-center gap-2.5">
                    <span
                      className={`relative h-6 w-11 rounded-full transition-colors duration-200 ease-in-out ${
                        flexible ? "bg-ember" : "bg-sand-line"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        data-testid="flexible-switch-knob"
                        className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-paper shadow transition-transform duration-200 ease-in-out ${
                          flexible ? "translate-x-5" : "translate-x-0"
                        } ${
                          switchDir === "right"
                            ? "switch-knob-travel-right"
                            : switchDir === "left"
                              ? "switch-knob-travel-left"
                              : ""
                        }`}
                      />
                    </span>
                    <input
                      type="checkbox"
                      checked={flexible}
                      onChange={(e) => {
                        setFlexible(e.target.checked);
                        clearFieldError("dates");
                      }}
                      className="sr-only"
                    />
                    <span className="text-meta text-soft-ink">{t.enquiry.flexibleLabel}</span>
                  </label>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-from" className="sr-only">
                      {t.enquiry.dateFromSr}
                    </label>
                    <input
                      id="enq-from"
                      type="date"
                      min={today}
                      className="field"
                      value={dateFrom}
                      disabled={flexible}
                      onChange={(e) => {
                        setDateFrom(e.target.value);
                        clearFieldError("dates");
                      }}
                      aria-invalid={Boolean(errors.dates) || undefined}
                      aria-describedby={errors.dates ? "enq-dates-error" : undefined}
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-to" className="sr-only">
                      {t.enquiry.dateToSr}
                    </label>
                    <input
                      id="enq-to"
                      type="date"
                      min={dateFrom || today}
                      className="field"
                      value={dateTo}
                      disabled={flexible}
                      onChange={(e) => {
                        setDateTo(e.target.value);
                        clearFieldError("dates");
                      }}
                      aria-invalid={Boolean(errors.dates) || undefined}
                      aria-describedby={errors.dates ? "enq-dates-error" : undefined}
                    />
                  </div>
                </div>
                {errors.dates && (
                  <p id="enq-dates-error" className="text-meta mt-1.5 text-ember-deep">
                    {t.enquiry.dateOrderError}
                  </p>
                )}
                {flexible && (
                  <p className="text-meta mt-2 text-moss">{t.enquiry.flexibleHint}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="enq-message" className="field-label">
                  {t.enquiry.notesLabel}{" "}
                  <span className="font-normal text-soft-ink/70">{t.enquiry.notesOptional}</span>
                </label>
                <textarea
                  id="enq-message"
                  rows={4}
                  className="field resize-y"
                  placeholder={t.enquiry.notesPlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-sand-line pt-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <button
                  type="submit"
                  disabled={isCooldown}
                  className="btn btn-ember w-full px-7 py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
                >
                  {submittedState === "success" && <CheckCircle size={18} weight="fill" />}
                  {t.enquiry.submitButton}
                  <ArrowRight size={18} weight="bold" />
                </button>
                <div
                  key={`status-${submitCount}`}
                  className={`text-meta mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 transition-colors duration-200 ease-in-out ${
                    submittedState === "error"
                      ? "text-ember-deep"
                      : submittedState === "success"
                        ? "success-pulse text-moss"
                        : "text-soft-ink/85"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {submittedState === "success" && (
                    <CheckCircle size={16} weight="fill" className="shrink-0 text-moss" />
                  )}
                  {submittedState === "error" && (
                    <WarningCircle size={16} weight="fill" className="shrink-0 text-ember-deep" />
                  )}
                  <span>{statusText}</span>
                  {submittedState === "success" && (
                    <a
                      href={compiledWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="enquiry-fallback-whatsapp"
                      className="link-trail font-semibold text-ember-deep"
                    >
                      {t.enquiry.openWhatsappDirectly}
                      <ArrowRight size={14} weight="bold" />
                    </a>
                  )}
                </div>
              </div>
              <a
                href={mailtoHref}
                className="link-trail shrink-0 self-start text-sm text-ember-deep sm:mt-2"
              >
                <EnvelopeSimple size={16} weight="bold" />
                {t.enquiry.emailLink}
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
