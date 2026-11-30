import { SiteForm } from "@/components/forms/SiteForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shopify agency accessibility testing",
  description:
    "We test your clients' stores and record your fixes with dates. We never fix code or take your clients. You stay the developer; we're the independent witness.",
  path: "/agencies",
});

export default function AgenciesPage() {
  return (
    <>
      <PageHero
        eyebrow="For agencies and developers"
        title="You fix. We prove it."
        subhead="Fair Witness Labs tests online stores and records what we see. We never write code, sell fixes or take clients. You stay your client's developer. We give your work a dated, independent record."
      >
        <div className="actions">
          <ButtonLink href="/free-check">Get a free check for a client store</ButtonLink>
          <ButtonLink href="#partners" variant="secondary">Join the partner list</ButtonLink>
        </div>
      </PageHero>

      <Section id="forwarded" label="01 / Start here" title="Got one of our results from a client? Start here." surface>
        <ul className="facts">
          <li><strong>We&apos;re not after your work.</strong> We don&apos;t do fixes and we never will. It&apos;s in our terms.</li>
          <li><strong>Every finding is reproducible.</strong> Each one lists the page, the time, the browser, and a recording, so you can see exactly what we saw.</li>
          <li><strong>We credit your fixes.</strong> When you&apos;ve made a change, tell us. We retest and record &ldquo;Fixed, retested&rdquo; with the date in the client&apos;s record, with your agency named if they agree.</li>
          <li><strong>Think a finding is wrong?</strong> Reply and tell us. If we got it wrong, we correct the record and say so.</li>
        </ul>
      </Section>

      <Section id="why" label="02 / Why" title="Why agencies send stores our way">
        <ol className="steps">
          <li><div><h3>Your work, on the record.</h3><p>A dated retest shows your client exactly what you fixed and when.</p></div></li>
          <li><div><h3>A neutral second opinion.</h3><p>Clients trust an independent tester&apos;s view of your work more than a self assessment. So do their lawyers.</p></div></li>
          <li><div><h3>Clear tickets, not vague scans.</h3><p>Findings are ranked by whether they block a purchase, with the WCAG reference and a recording.</p></div></li>
          <li><div><h3>No conflict.</h3><p>We never pitch our own fixes, apps or widgets to your client.</p></div></li>
        </ol>
      </Section>

      <Section id="flow" label="03 / Process" title="How it works with an agency" surface>
        <ol className="steps">
          <li><p>Send us a client store (with your client&apos;s OK), or forward our result to your team.</p></li>
          <li><p>We test by hand and send findings to you and your client, or just you, as you prefer.</p></li>
          <li><p>You fix.</p></li>
          <li><p>We retest and record the fix with a date.</p></li>
        </ol>
      </Section>

      <Section id="finding" label="04 / Technical detail" title="For developers: what's in a finding">
        <p>Each finding in an Assurance Report includes:</p>
        <ul>
          <li>Page URL, time (ET), browser and version, assistive tech used</li>
          <li>Steps to reproduce</li>
          <li>What we expected and what happened</li>
          <li>WCAG 2.2 success criterion reference</li>
          <li>Screenshot or recording reference with its digital fingerprint</li>
          <li>Severity: blocks a purchase, serious, or minor</li>
          <li>Plain fix guidance (a direction, not code)</li>
        </ul>
        <p>We test public pages only. If you&apos;d like us to test a staging store before release, ask.</p>
      </Section>

      <section className="section section--surface" id="partners" aria-labelledby="partners-title">
        <div className="container split">
          <div>
            <span className="section-label">05 / Partner programme</span>
            <h2 id="partners-title">A partner programme is coming</h2>
            <p>
              We&apos;re building a programme for agencies that want regular, independent testing across their
              client stores, under their own name or ours. Join the list and we&apos;ll email you once when it
              opens. No newsletter.
            </p>
          </div>
          <SiteForm formKey="partner" />
        </div>
      </section>

      <CtaBand
        title="Let's make your client's store easier to buy from, and prove it."
        label="Get a free check for a client store"
      />
    </>
  );
}
