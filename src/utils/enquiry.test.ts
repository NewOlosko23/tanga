import assert from "node:assert/strict";
import test from "node:test";
import {
  formatWhatsappEnquiry,
  hasEnquiryErrors,
  validateEnquiryFields,
} from "./enquiry";

test("validateEnquiryFields flags missing name and missing phone", () => {
  const errors = validateEnquiryFields({
    name: " ",
    phone: "",
    email: "",
    flexible: false,
    dateFrom: "",
    dateTo: "",
  });
  assert.equal(errors.name, "required");
  assert.equal(errors.phone, "required");
  assert.equal(hasEnquiryErrors(errors), true);
});

test("validateEnquiryFields catches invalid phone numbers and invalid email addresses", () => {
  const errors = validateEnquiryFields({
    name: "Amani Ochieng",
    phone: "123",
    email: "not-an-email",
    flexible: false,
    dateFrom: "2027-07-10",
    dateTo: "2027-07-05",
  });
  assert.equal(errors.name, undefined);
  assert.equal(errors.phone, "invalid");
  assert.equal(errors.email, "invalid");
  assert.equal(errors.dates, "order");
  assert.equal(hasEnquiryErrors(errors), true);
});

test("validateEnquiryFields accepts valid international phone, optional blank email, and flexible dates", () => {
  const errors = validateEnquiryFields({
    name: "Amina Wanjiru",
    phone: "+254 701 969 194",
    email: "",
    flexible: true,
    dateFrom: "2027-08-12",
    dateTo: "2027-08-01",
  });
  assert.deepEqual(errors, {});
  assert.equal(hasEnquiryErrors(errors), false);
});

test("formatWhatsappEnquiry includes all enquiry details in structured handoff", () => {
  const message = formatWhatsappEnquiry(
    {
      intro: "Hello Tangatanga Trails,\n\nI would like to enquire about planning a trip.",
      name: "Name",
      contact: "Contact",
      email: "Email",
      destination: "Preferred destination",
      dates: "Travel dates",
      group: "Number of travellers",
      tripType: "Trip type",
      notes: "Additional requirements",
      closing: "Please get in touch to discuss the arrangements.",
    },
    {
      name: "Amina Wanjiru",
      phone: "+254 701 969 194",
      email: "amina@example.com",
      destination: "Maasai Mara",
      dates: "Flexible",
      groupSize: 4,
      tripType: "Multi-day",
      notes: "Sunrise game drives",
      noneLabel: "None specified",
    }
  );

  assert.match(message, /Name: Amina Wanjiru/);
  assert.match(message, /Contact: \+254 701 969 194 \/ amina@example\.com/);
  assert.match(message, /Preferred destination: Maasai Mara/);
  assert.match(message, /Number of travellers: 4/);
  assert.match(message, /Additional requirements: Sunrise game drives/);
  assert.match(message, /Please get in touch to discuss the arrangements\./);
});
