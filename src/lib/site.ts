/**
 * Single source of truth for brand facts, navigation and offer details.
 * Change a price or a link here and every page picks it up.
 */
export const site = {
  name: "Fair Witness Labs",
  shortName: "FWL",
  tagline: "Independent testing for online stores.",
  signature: "We test. Your developer fixes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fairwitnesslabs.com",
  email: "hello@fairwitnesslabs.com",
  /**
   * Search engines stay out until launch. Set NEXT_PUBLIC_ALLOW_INDEXING=true in Vercel
   * (production only) on launch day; every robots signal flips together.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  /** Business mailbox address. Leave empty until one exists; the footer hides the line. */
  postalAddress: "",
  leadTester: "Maninder Singh",
  turnaround: {
    freeCheck: "about 2 business days",
    report: "within 5 business days of your intake form",
    reply: "within 1 business day",
  },
} as const;

export const offers = {
  freeCheck: { name: "Free check", price: "Free" },
  report: {
    name: "Assurance Report",
    price: "USD 590",
    priceNote: "one time",
  },
  managed: {
    name: "Managed Assurance",
    price: "From USD 1,075 a month",
    priceNote: "Limited places",
  },
} as const;

/** Stripe payment link. Falls back to the contact page until Stripe is set up. */
export const reportOrderHref =
  process.env.NEXT_PUBLIC_STRIPE_REPORT_URL || "/contact?topic=report";

export const reportOrderIsExternal = Boolean(process.env.NEXT_PUBLIC_STRIPE_REPORT_URL);

export const mainNav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demand-letter", label: "Demand letter" },
  { href: "/agencies", label: "For agencies" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = [
  {
    title: "Services",
    links: [
      { href: "/free-check", label: "Free check" },
      { href: "/pricing#assurance-report", label: "Assurance Report" },
      { href: "/pricing#managed-assurance", label: "Managed Assurance" },
      { href: "/pricing#monitoring", label: "Monitoring (coming soon)" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/verify", label: "Verify a file" },
      { href: "/about", label: "About" },
      { href: "/agencies", label: "For agencies" },
      { href: "/demand-letter", label: "Demand letter" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/accessibility", label: "Accessibility statement" },
    ],
  },
] as const;
