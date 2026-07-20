export type FormType =
  | "contact"
  | "early-access"
  | "partner"
  | "newsletter"
  | "coming-soon"
  | "store-enquiry";

export interface ContactFormPayload {
  formType: "contact";
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
  origin?: string;
}

export interface EarlyAccessFormPayload {
  formType: "early-access";
  name: string;
  email: string;
  currentCity: string;
  origin?: string;
}

export interface PartnerFormPayload {
  formType: "partner";
  name: string;
  company: string;
  location: string;
  infrastructureType: string;
  origin?: string;
}

export interface NewsletterFormPayload {
  formType: "newsletter";
  email: string;
  origin?: string;
}

export interface ComingSoonFormPayload {
  formType: "coming-soon";
  email: string;
  origin?: string;
}

export interface StoreEnquiryFormPayload {
  formType: "store-enquiry";
  name: string;
  phone: string;
  email: string;
  productInterest: string;
  quantity: string;
  origin?: string;
}

export type FormPayload =
  | ContactFormPayload
  | EarlyAccessFormPayload
  | PartnerFormPayload
  | NewsletterFormPayload
  | ComingSoonFormPayload
  | StoreEnquiryFormPayload;

export type FormSubmission = FormPayload & {
  id: string;
  createdAt: string;
};

const API_ENDPOINT = "/api/forms";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateEmail(value: unknown): string {
  if (!isNonEmptyString(value)) {
    throw new Error("Email is required.");
  }

  const email = value.trim();
  if (!email.includes("@") || email.length < 5) {
    throw new Error("Please enter a valid email address.");
  }

  return email;
}

function validateString(value: unknown, label: string): string {
  if (!isNonEmptyString(value)) {
    throw new Error(`${label} is required.`);
  }

  return value.trim();
}

export function validateFormPayload(body: unknown): FormPayload {
  if (typeof body !== "object" || body === null) {
    throw new Error("Request body must be a JSON object.");
  }

  const payload = body as Record<string, unknown>;
  const formType = validateString(payload.formType, "formType") as FormType;

  switch (formType) {
    case "contact":
      return {
        formType,
        name: validateString(payload.name, "Full name"),
        email: validateEmail(payload.email),
        subject: validateString(payload.subject, "Subject"),
        message: validateString(payload.message, "Message"),
        phone: typeof payload.phone === "string" ? payload.phone.trim() : undefined,
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    case "early-access":
      return {
        formType,
        name: validateString(payload.name, "Full name"),
        email: validateEmail(payload.email),
        currentCity: validateString(payload.currentCity, "Current city"),
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    case "partner":
      return {
        formType,
        name: validateString(payload.name, "Full name"),
        company: validateString(payload.company, "Company"),
        location: validateString(payload.location, "Location"),
        infrastructureType: validateString(payload.infrastructureType, "Infrastructure type"),
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    case "newsletter":
      return {
        formType,
        email: validateEmail(payload.email),
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    case "coming-soon":
      return {
        formType,
        email: validateEmail(payload.email),
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    case "store-enquiry":
      return {
        formType,
        name: validateString(payload.name, "Full name"),
        phone: validateString(payload.phone, "Phone number"),
        email: validateEmail(payload.email),
        productInterest: validateString(payload.productInterest, "Product interest"),
        quantity: validateString(payload.quantity, "Quantity"),
        origin: typeof payload.origin === "string" ? payload.origin.trim() : undefined,
      };
    default:
      throw new Error(`Unsupported formType: ${formType}`);
  }
}

export async function submitForm(payload: FormPayload) {
  const response = await fetch(API_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || "Failed to submit the form.");
  }

  return response.json();
}
