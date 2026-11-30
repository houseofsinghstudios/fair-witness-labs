import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

type Copy = { title: string; body: ReactNode };

const copy: Record<string, Copy> = {
  "free-check": {
    title: "Got it. Your check is booked.",
    body: (
      <>
        <p className="lede">
          A person will test your store by hand and email your private result, usually within 2 business days.
          Nothing else to do now.
        </p>
        <h2>What happens next</h2>
        <ol className="steps">
          <li><p>We test your store as a new visitor from the US. You won&apos;t notice anything.</p></li>
          <li><p>We write up three plain answers and your top three findings.</p></li>
          <li><p>You get a private link. Keep it, forward it to your developer, or ask us to delete it.</p></li>
        </ol>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/how-it-works" className="text-link">While you wait, see how we test</Link>
        </p>
      </>
    ),
  },
  contact: {
    title: "Thanks, your message is in.",
    body: <p className="lede">We reply within 1 business day, Monday to Friday, US Eastern Time.</p>,
  },
  "demand-letter": {
    title: "Thanks, we've got your enquiry.",
    body: (
      <p className="lede">
        We&apos;ll reply by the next business day. If your lawyer has questions about our method, they can email
        us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
  partner: {
    title: "You're on the list.",
    body: <p className="lede">We&apos;ll email you once when the partner programme opens. No newsletter.</p>,
  },
};

export function generateStaticParams() {
  return Object.keys(copy).map((form) => ({ form }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  return pageMetadata({
    title: copy[form]?.title ?? "Thank you",
    description: "Your request reached Fair Witness Labs.",
    path: `/thanks/${form}`,
    noindex: true,
  });
}

export default async function ThanksPage({ params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  const c = copy[form];
  if (!c) notFound();
  return (
    <div className="page-hero">
      <div className="container stack">
        <span className="section-label">Received</span>
        <h1>{c.title}</h1>
        {c.body}
        <div className="actions">
          <ButtonLink href="/" variant="secondary">Go to home</ButtonLink>
        </div>
      </div>
    </div>
  );
}
