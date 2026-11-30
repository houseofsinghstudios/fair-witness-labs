import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { offers, reportOrderHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Accessibility testing pricing",
  description:
    "Free checkout check, a USD 590 Assurance Report, or Managed Assurance for stores that have received a demand letter. Clear prices, no fixes sold, ever.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear prices. No fixes to upsell."
        subhead="We only sell testing and dated evidence. Your developer or agency does the fixing, so there's nothing hidden at the end."
      />

      <section className="section section--flush" aria-label="Offers">
        <div className="container offers">
          <article className="offer" id="free-check" aria-labelledby="p-free">
            <h2 id="p-free" style={{ fontSize: "1.5rem" }}>{offers.freeCheck.name}</h2>
            <p className="offer__price">{offers.freeCheck.price}</p>
            <p className="offer__best"><strong>Best for:</strong> seeing whether this is useful before you spend anything.</p>
            <ul>
              <li>A person tests home, a product, cart and the start of checkout</li>
              <li>Keyboard and screen reader test of your buying path</li>
              <li>Cookie Decline check and subscription terms check</li>
              <li>Private one page result with your top three findings</li>
              <li>Result in about 2 business days</li>
            </ul>
            <div className="offer__foot">
              <ButtonLink href="/free-check">Get your free check</ButtonLink>
            </div>
          </article>

          <article className="offer offer--featured" id="assurance-report" aria-labelledby="p-report">
            <h2 id="p-report" style={{ fontSize: "1.5rem" }}>{offers.report.name}</h2>
            <p className="offer__price">{offers.report.price}</p>
            <p className="offer__price-note">{offers.report.priceNote}</p>
            <p className="offer__best"><strong>Best for:</strong> owners who want a full, dated record and a clear list for their developer.</p>
            <ul>
              <li>About 8 to 10 pages of your buying path tested by hand: home, a collection, two products, search, cart, start of checkout, contact and newsletter forms</li>
              <li>Keyboard, screen reader (VoiceOver) and zoom testing against WCAG 2.2 Level AA, plus automated scans</li>
              <li>Every request after a visitor clicks Decline, with its time</li>
              <li>Subscription terms as a new subscriber sees them, if you sell subscriptions</li>
              <li>Every finding ranked: blocks a purchase, serious, or minor, with fix guidance for your developer</li>
              <li>A scope statement: pages, dates, tools, and what we didn&apos;t test</li>
              <li>Evidence file with a digital fingerprint on each screenshot and recording, kept for 12 months</li>
              <li>One retest of fixed items within 30 days, recorded with its own date</li>
              <li>Delivered within 5 business days of your intake form</li>
            </ul>
            <div className="offer__foot">
              <ButtonLink href={reportOrderHref}>Order the Assurance Report</ButtonLink>
              <p>Pay by card. After checkout, a 5 minute form confirms your pages and dates.</p>
            </div>
          </article>

          <article className="offer" id="managed-assurance" aria-labelledby="p-managed">
            <h2 id="p-managed" style={{ fontSize: "1.5rem" }}>{offers.managed.name}</h2>
            <p className="offer__price">{offers.managed.price}</p>
            <p className="offer__price-note">{offers.managed.priceNote}</p>
            <p className="offer__best"><strong>Best for:</strong> stores that have already received a demand letter, complaint or lawsuit about their website.</p>
            <ul>
              <li>An Assurance Report to start, then monthly retests of your buying path</li>
              <li>Each fix your developer makes, retested and recorded with its date</li>
              <li>An organised, dated evidence history you can share with your lawyer</li>
              <li>Direct line to your lead tester</li>
              <li>Coordinated with your lawyer and developer; we never replace either</li>
            </ul>
            <div className="offer__foot">
              <ButtonLink href="/contact?topic=managed" variant="secondary">Ask about Managed Assurance</ButtonLink>
              <p>We ask that your lawyer knows you&apos;re working with us. Minimum term 3 months.</p>
            </div>
          </article>
        </div>
      </section>

      <Section id="monitoring" label="Coming soon" title="Monitoring" surface>
        <p>
          Automatic monthly retests and an always current record, for stores that want to keep their evidence
          fresh without thinking about it. Ask about it when you order, or{" "}
          <a href="/contact?topic=other">tell us you&apos;re interested</a>.
        </p>
      </Section>

      <Section id="never-sell" title="What we never sell">
        <ul className="never">
          <li>No code fixes</li>
          <li>No widgets</li>
          <li>No apps</li>
          <li>No legal advice</li>
          <li>No badges</li>
        </ul>
        <p>That&apos;s how we stay independent. It&apos;s also why your developer can trust our findings.</p>
      </Section>

      <Section id="compare" title="How this is different" surface>
        <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="compare-caption">
          <table>
            <caption id="compare-caption">Widgets, automated scanners and Fair Witness Labs compared</caption>
            <thead>
              <tr>
                <th scope="col"><span className="visually-hidden">Question</span></th>
                <th scope="col">Accessibility widget</th>
                <th scope="col">Automated scanner</th>
                <th scope="col">Fair Witness Labs</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Who does the testing</th><td>Software, on page load</td><td>Software</td><td>A person, by hand, plus automated scans</td></tr>
              <tr><th scope="row">Tests the real path to checkout</th><td>Rarely</td><td>Partly</td><td>Yes, step by step</td></tr>
              <tr><th scope="row">Dated recordings of what happened</th><td>No</td><td>Screenshots at best</td><td>Yes, with digital fingerprints</td></tr>
              <tr><th scope="row">Sells you the fix</th><td>Often</td><td>Sometimes</td><td>Never</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="pricing-faq" title="Pricing questions">
        <FaqList
          items={[
            { q: "Is it a subscription?", a: <p>The Assurance Report is one time. Managed Assurance is monthly. Monitoring is coming soon.</p> },
            { q: "Can my agency pay?", a: <p>Yes. Tell us in the intake form and we&apos;ll put the store name on the report.</p> },
            { q: "Refunds?", a: <p>If we haven&apos;t started testing, we refund in full. Once testing has started, we deliver the report. If we can&apos;t test your store at all (for example it&apos;s password protected), we refund in full.</p> },
            { q: "Prices in USD?", a: <p>Yes. Your bank may apply its own exchange fee if your card isn&apos;t in USD.</p> },
            { q: "Do you charge to retest?", a: <p>One retest within 30 days is included with the Assurance Report.</p> },
          ]}
        />
      </Section>

      <CtaBand title="Not sure which one? Start free." />
    </>
  );
}
