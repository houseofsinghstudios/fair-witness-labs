import { ButtonLink } from "@/components/ui/ButtonLink";
import { pageMetadata } from "@/lib/metadata";
import { reportOrderHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your payment didn't go through",
  description: "Nothing was charged. Try again or use a different card.",
  path: "/order/cancelled",
  noindex: true,
});

export default function OrderCancelledPage() {
  return (
    <div className="page-hero">
      <div className="container stack">
        <span className="section-label">Payment</span>
        <h1>Your payment didn&apos;t go through.</h1>
        <p className="lede">Your bank declined the card or the page timed out. Nothing was charged. Try again, or use a different card.</p>
        <div className="actions">
          <ButtonLink href={reportOrderHref}>Try again</ButtonLink>
        </div>
      </div>
    </div>
  );
}
