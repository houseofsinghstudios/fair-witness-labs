/**
 * Form definitions shared by the browser (rendering) and the server (validation).
 * Plain data only, so the same object works on both sides.
 */
export type Option = { value: string; label: string };

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "email" | "url" | "select" | "radio" | "checkbox" | "textarea";
  required?: boolean;
  help?: string;
  autoComplete?: string;
  options?: Option[];
  maxLength?: number;
  /** Error message when a required field is empty. */
  requiredMessage?: string;
  /** Extra text shown when a given option is chosen. */
  notes?: Record<string, { text: string; href?: string; linkText?: string }>;
};

export type FormKey = "free-check" | "contact" | "demand-letter" | "partner";

export type FormDef = {
  key: FormKey;
  subject: string;
  submitLabel: string;
  pendingLabel: string;
  fields: FieldDef[];
};

const STORE_FIELD: FieldDef = {
  name: "store",
  label: "Store address",
  type: "url",
  required: true,
  help: "For example yourstore.com",
  autoComplete: "url",
  requiredMessage: "Add your store address so we know which store to test.",
  maxLength: 200,
};

const NAME_FIELD: FieldDef = {
  name: "name",
  label: "Your name",
  type: "text",
  required: true,
  autoComplete: "name",
  requiredMessage: "Add your name so we know who to reply to.",
  maxLength: 120,
};

export const forms: Record<FormKey, FormDef> = {
  "free-check": {
    key: "free-check",
    subject: "Free check request",
    submitLabel: "Send my request",
    pendingLabel: "Sending your request…",
    fields: [
      STORE_FIELD,
      NAME_FIELD,
      {
        name: "email",
        label: "Work email",
        type: "email",
        required: true,
        help: "We send your result here",
        autoComplete: "email",
        requiredMessage: "Check your email address. We send your result there.",
        maxLength: 200,
      },
      {
        name: "role",
        label: "Your role",
        type: "radio",
        required: true,
        requiredMessage: "Choose the role closest to yours.",
        options: [
          { value: "owner", label: "Owner or founder" },
          { value: "lead", label: "Ecommerce or marketing lead" },
          { value: "developer", label: "Developer or agency" },
          { value: "other", label: "Other" },
        ],
      },
      {
        name: "subscriptions",
        label: "Do you sell subscriptions on your store?",
        type: "radio",
        required: true,
        help: "Subscribe and save, memberships, refills",
        requiredMessage: "Choose yes, no or not sure.",
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
          { value: "not-sure", label: "Not sure" },
        ],
      },
      {
        name: "focus",
        label: "Anything you'd like us to look at first?",
        type: "text",
        help: "For example a product that sells well",
        maxLength: 300,
      },
      {
        name: "authorised",
        label: "I work for this store, or I'm allowed to ask for this check.",
        type: "checkbox",
        required: true,
        requiredMessage: "Please confirm you work for this store or are allowed to ask for this check.",
      },
    ],
  },
  contact: {
    key: "contact",
    subject: "Contact message",
    submitLabel: "Send message",
    pendingLabel: "Sending your message…",
    fields: [
      NAME_FIELD,
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        autoComplete: "email",
        requiredMessage: "Check your email address so we can reply.",
        maxLength: 200,
      },
      { ...STORE_FIELD, required: false, help: undefined },
      {
        name: "topic",
        label: "What's this about?",
        type: "select",
        required: true,
        requiredMessage: "Choose what your message is about.",
        options: [
          { value: "result", label: "A free check result" },
          { value: "report", label: "The Assurance Report" },
          { value: "managed", label: "Managed Assurance" },
          { value: "developer", label: "I'm a developer or agency" },
          { value: "demand-letter", label: "A demand letter" },
          { value: "other", label: "Something else" },
        ],
        notes: {
          "demand-letter": {
            text: "You may find our demand letter page helpful first.",
            href: "/demand-letter",
            linkText: "Read the demand letter page",
          },
        },
      },
      {
        name: "message",
        label: "Your message",
        type: "textarea",
        required: true,
        requiredMessage: "Add a short message so we know how to help.",
        maxLength: 4000,
      },
    ],
  },
  "demand-letter": {
    key: "demand-letter",
    subject: "Demand letter enquiry",
    submitLabel: "Send my enquiry",
    pendingLabel: "Sending your enquiry…",
    fields: [
      { ...STORE_FIELD, help: undefined },
      NAME_FIELD,
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        autoComplete: "email",
        requiredMessage: "Check your email address so we can reply.",
        maxLength: 200,
      },
      {
        name: "arrived",
        label: "When did the letter or claim arrive?",
        type: "text",
        required: true,
        help: "Approximate date is fine",
        requiredMessage: "Tell us roughly when the letter or claim arrived.",
        maxLength: 100,
      },
      {
        name: "lawyer",
        label: "Does your lawyer know you're contacting us?",
        type: "radio",
        required: true,
        requiredMessage: "Choose one answer about your lawyer.",
        options: [
          { value: "yes", label: "Yes" },
          { value: "not-yet", label: "Not yet" },
          { value: "no-lawyer", label: "I don't have a lawyer yet" },
        ],
        notes: {
          "no-lawyer": {
            text: "We'd encourage you to speak to one before replying to the letter. Your state bar association has a lawyer referral service.",
          },
        },
      },
      {
        name: "maintainer",
        label: "Who looks after your store?",
        type: "select",
        options: [
          { value: "in-house", label: "In house developer" },
          { value: "agency", label: "Agency" },
          { value: "freelancer", label: "Freelancer" },
          { value: "self", label: "We do it ourselves" },
        ],
      },
      {
        name: "details",
        label: "Anything else we should know?",
        type: "textarea",
        maxLength: 4000,
      },
    ],
  },
  partner: {
    key: "partner",
    subject: "Partner list sign up",
    submitLabel: "Join the partner list",
    pendingLabel: "Adding you to the list…",
    fields: [
      {
        name: "agency",
        label: "Agency name",
        type: "text",
        required: true,
        autoComplete: "organization",
        requiredMessage: "Add your agency name.",
        maxLength: 160,
      },
      NAME_FIELD,
      {
        name: "email",
        label: "Email",
        type: "email",
        required: true,
        autoComplete: "email",
        requiredMessage: "Check your email address so we can reach you.",
        maxLength: 200,
      },
      {
        name: "stores",
        label: "Roughly how many Shopify stores do you look after?",
        type: "radio",
        required: true,
        requiredMessage: "Choose roughly how many stores you look after.",
        options: [
          { value: "1-5", label: "1 to 5" },
          { value: "6-20", label: "6 to 20" },
          { value: "21-50", label: "21 to 50" },
          { value: "50+", label: "More than 50" },
        ],
      },
    ],
  },
};

export type FormState = {
  status: "idle" | "error";
  errors: Record<string, string>;
  values: Record<string, string>;
  message?: string;
  /** Increments on every submit so the browser can move focus to the error summary. */
  attempt: number;
};

export const initialFormState: FormState = { status: "idle", errors: {}, values: {}, attempt: 0 };
