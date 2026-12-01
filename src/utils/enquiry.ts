export type EnquiryValidationInput = {
  name: string;
  phone: string;
  email: string;
  flexible: boolean;
  dateFrom: string;
  dateTo: string;
};

export type EnquiryValidationErrors = {
  name?: "required";
  phone?: "required" | "invalid";
  email?: "invalid";
  dates?: "order";
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;

/** Validates required name, formatted phone/WhatsApp number, optional email, and date range order. */
export function validateEnquiryFields(input: EnquiryValidationInput): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  const trimmedName = input.name.trim();
  if (trimmedName.length < 2) {
    errors.name = "required";
  }

  const trimmedPhone = input.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, "");
  if (trimmedPhone.length === 0) {
    errors.phone = "required";
  } else if (
    !PHONE_ALLOWED_PATTERN.test(trimmedPhone) ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    errors.phone = "invalid";
  }

  const trimmedEmail = input.email.trim();
  if (trimmedEmail.length > 0 && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "invalid";
  }

  if (!input.flexible && input.dateFrom && input.dateTo && input.dateTo < input.dateFrom) {
    errors.dates = "order";
  }

  return errors;
}

export function hasEnquiryErrors(errors: EnquiryValidationErrors): boolean {
  return Boolean(errors.name || errors.phone || errors.email || errors.dates);
}

export type WhatsappMessageLabels = {
  intro: string;
  name: string;
  contact: string;
  email: string;
  destination: string;
  dates: string;
  group: string;
  tripType: string;
  notes: string;
  closing: string;
};

export type WhatsappMessageValues = {
  name: string;
  phone: string;
  email: string;
  destination: string;
  dates: string;
  groupSize: number;
  tripType: string;
  notes: string;
  noneLabel: string;
};

/**
 * Formats a clean, structured WhatsApp enquiry preserving every submitted field.
 */
export function formatWhatsappEnquiry(
  labels: WhatsappMessageLabels,
  values: WhatsappMessageValues
): string {
  const contactSummary = values.email.trim()
    ? `${values.phone.trim() || "-"} / ${values.email.trim()}`
    : values.phone.trim() || "-";

  const lines = [
    labels.intro,
    "",
    `${labels.name}: ${values.name.trim() || "-"}`,
    `${labels.contact}: ${contactSummary}`,
    `${labels.destination}: ${values.destination}`,
    `${labels.dates}: ${values.dates}`,
    `${labels.group}: ${values.groupSize}`,
    `${labels.tripType}: ${values.tripType}`,
    `${labels.notes}: ${values.notes.trim() || values.noneLabel}`,
    "",
    labels.closing,
  ];

  return lines.join("\n");
}
