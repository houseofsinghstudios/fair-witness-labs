import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList, type FaqItem } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Questions about store testing",
  description:
    "Is it legal advice? Do you need store access? What about widgets? Straight answers about our free check, the Assurance Report and how we work with developers.",
  path: "/faq",
});

type Group = { id: string; title: string; items: (FaqItem & { text: string })[] };

// `text` is the plain answer used for search engine FAQ markup.
const groups: Group[] = [
  {
    id: "free-check",
    title: "About the free check",
    items: [
      { q: "How did I get a result I didn't ask for?", text: "We sometimes test public storefronts first and send the result to the owner. We only looked at what any shopper can see. Your result is private, hidden from search engines, and deleted after 30 days unless you ask us to keep it. You can delete it sooner from the result page.", a: null },
      { q: "Is the free check really free?", text: "Yes. No card, no call, no catch. If it's useful, the full Assurance Report is USD 590. If not, that's fine.", a: null },
      { q: "How long does it take?", text: "About 2 business days from your request.", a: null },
      { q: "Do you need access to my store?", text: "No. We test your public store, the way a shopper sees it. We never need your admin login.", a: null },
    ],
  },
  {
    id: "findings",
    title: "About what we find",
    items: [
      { q: "Is this legal advice?", text: "No. We're a testing firm, not a law firm. We report what we observed. For legal questions, please ask a lawyer. Many owners share our report with theirs.", a: null },
      { q: "Will a report stop a demand letter or lawsuit?", text: "No test can promise that. A report gives you a clear, dated record of what your checkout did on a given day, what was found, and what was fixed and when.", a: null },
      { q: "How do I know you didn't change the evidence later?", text: "Every screenshot and recording gets a SHA 256 fingerprint when we capture it, and the list of fingerprints is independently timestamped by an outside service. If anyone changes a file afterwards, including us, its fingerprint no longer matches the one in your report. You can check any file yourself on our Verify a file page, or with a built in command on your computer.", a: null },
      { q: "Does a good result mean my store meets the ADA?", text: "No tester can tell you that. We tell you what we saw against WCAG 2.2 Level AA on the pages and dates we tested.", a: null },
      { q: "Why do you check cookie Decline and subscriptions too?", text: "Because they sit on the same path to checkout, and both are areas where store owners often want a clear record. We report what we saw; your lawyer can tell you what it means.", a: null },
      { q: "What's the link to AI shopping assistants?", text: "The page structure screen readers rely on is one of the ways AI shopping assistants read a store, according to Google's Chrome team. A product page a screen reader can't use may be hard for them too.", a: null },
    ],
  },
  {
    id: "widgets",
    title: "Widgets, developers and agencies",
    items: [
      { q: "We already have an accessibility widget.", text: "Many stores do. We test with it switched on, the way shoppers see it, and report what we find. We don't sell widgets or replacements. Whether you keep yours is your call.", a: null },
      { q: "We have a developer or agency.", text: "Good. We don't fix, so we don't compete with them. With your OK, we send findings straight to them and retest their fixes.", a: null },
      { q: "Can you fix the problems for us?", text: "No, and that's on purpose. If we fixed what we tested, we'd be grading our own work. Your developer or agency fixes; we retest and record it.", a: null },
    ],
  },
  {
    id: "money",
    title: "Money and scope",
    items: [
      { q: "What does it cost?", text: "The free check is free. The Assurance Report is USD 590, one time. Managed Assurance is from USD 1,075 a month for stores that have received a demand letter or claim.", a: null },
      { q: "Do you test platforms other than Shopify?", text: "Yes, if the store is public. Most of the stores we test run on Shopify.", a: null },
      { q: "Why only US stores?", text: "For now we test stores that sell to US shoppers. Canada is next.", a: null },
      { q: "What happens to my data?", text: "We keep free check results for 30 days and Assurance Report evidence for 12 months, unless you ask us to delete it sooner. See our Privacy notice.", a: null },
    ],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.text } })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <PageHero title="Questions, answered plainly" subhead="Grouped so you can find yours fast. Every answer starts with the direct answer." />
      <section className="section section--flush" aria-label="Questions">
        <div className="container" style={{ maxWidth: "52rem" }}>
          {groups.map((g) => (
            <div className="faq-group" key={g.id}>
              <h2 id={g.id}>{g.title}</h2>
              <FaqList items={g.items.map((i) => ({ q: i.q, a: <p>{i.text}</p> }))} />
            </div>
          ))}
          <p style={{ marginTop: "2.5rem" }}>
            <strong>Still have a question?</strong> <Link href="/contact">Ask us</Link>. Privacy details are in our{" "}
            <Link href="/privacy">Privacy notice</Link>.
          </p>
        </div>
      </section>
      <CtaBand title="Ready when you are." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
