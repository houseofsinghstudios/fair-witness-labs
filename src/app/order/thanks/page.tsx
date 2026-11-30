import { ButtonLink } from "@/components/ui/ButtonLink";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Your Assurance Report is booked",
  description: "What happens after you order the Assurance Report.",
  path: "/order/thanks",
  noindex: true,
});

export default function OrderThanksPage() {
  return (
    <div className="page-hero">
      <div className="container stack">
        <span className="section-label">Order received</span>
        <h1>Thank you. Your Assurance Report is booked.</h1>
        <h2>What happens next</h2>
        <ol className="steps">
          <li><p><strong>Today:</strong> we email you a 5 minute intake form so we can confirm your pages and dates.</p></li>
          <li><p><strong>Within 1 business day:</strong> we email you the exact list of pages we&apos;ll test.</p></li>
          <li><p><strong>Within 5 business days of your form:</strong> your signed report and evidence file arrive.</p></li>
        </ol>
        <p>A receipt is on its way to your email.</p>
        <ButtonLink href="/" variant="secondary">Go to home</ButtonLink>
      </div>
    </div>
  );
}
