import { SiteForm } from "@/components/forms/SiteForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Cite, SourceList } from "@/components/ui/Citations";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { reportOrderHref } from "@/lib/site";
import { sources } from "@/lib/sources";

export const metadata = pageMetadata({
  title: "Got an ADA website demand letter?",
  description:
    "Received a demand letter about your website's accessibility? Talk to your lawyer first. Then get independent, dated testing of what your store does today.",
  path: "/demand-letter",
});

export default function DemandLetterPage() {
  return (
    <>
      <PageHero
        eyebrow="Demand letter"
        title="Received a demand letter about your website?"
        subhead="You're not the first, and you're not alone. Here's a calm way to think about the next few days."
      />

      <Section id="first-steps" title="A few sensible first steps" flush>
        <ol className="steps">
          <li><div><h3>Talk to a lawyer before you reply.</h3><p>Letters often have deadlines, and how you respond matters. We&apos;re not lawyers and can&apos;t tell you what to say.</p></div></li>
          <li><div><h3>Don&apos;t change your store in a panic.</h3><p>Ask your lawyer whether you should keep a record of how the store looks today before making changes.</p></div></li>
          <li><div><h3>Keep everything.</h3><p>The letter, envelope, emails and dates. Your lawyer will want them.</p></div></li>
          <li><div><h3>Find out what your store actually does today.</h3><p>That&apos;s where we can help.</p></div></li>
        </ol>
        <p className="small" style={{ marginTop: "1rem" }}>This is general information, not legal advice.</p>
      </Section>

      <Section id="roles" title="Your lawyer handles the law. We record the facts." surface>
        <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="roles-caption">
          <table>
            <caption id="roles-caption">Who does what</caption>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">What they do</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Your lawyer</th><td>Reads the letter and advises you. Decides how to respond. Talks to the other side.</td></tr>
              <tr><th scope="row">Fair Witness Labs</th><td>Tests your store and records what a shopper experiences. Gives you dated evidence of what we saw, and when. Retests after your developer fixes, with new dates.</td></tr>
              <tr><th scope="row">Your developer or agency</th><td>Fixes what needs fixing. We give them clear, reproducible findings and record their fixes.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="pull">We never replace your lawyer or your developer. We give them both the facts.</p>
      </Section>

      <Section id="help" title="Two ways we can help">
        <div className="grid grid--2">
          <article className="card">
            <h3>Assurance Report, USD 590</h3>
            <p>A full independent test of your buying path, every finding ranked with evidence, and one retest within 30 days. Delivered within 5 business days of your intake form.</p>
            <ButtonLink href={reportOrderHref}>Order the Assurance Report</ButtonLink>
          </article>
          <article className="card">
            <h3>Managed Assurance, from USD 1,075 a month</h3>
            <p>For stores working through a letter or claim. We start with a full report, then retest monthly and after each fix, building a dated history you and your lawyer can point to. Limited places.</p>
            <ButtonLink href="#enquiry" variant="secondary">Ask about Managed Assurance</ButtonLink>
          </article>
        </div>
      </Section>

      <section className="section section--surface" aria-labelledby="enquiry-title" id="enquiry">
        <div className="container">
          <h2 id="enquiry-title">Tell us a little. We&apos;ll reply within 1 business day.</h2>
          <SiteForm
            formKey="demand-letter"
            beforeSubmit={
              <div className="callout">
                <p>
                  <strong>Please don&apos;t send us the letter itself</strong> unless your lawyer says it&apos;s fine
                  to share. We don&apos;t need it to test your store.
                </p>
              </div>
            }
            afterSubmit="Private. Not legal advice. We'll ask you to confirm your lawyer knows before we start testing."
          />
        </div>
      </section>

      <Section id="dl-faq" title="Common questions">
        <FaqList
          items={[
            { q: "Will a report make the letter go away?", a: <p>No test can promise that. A report gives you and your lawyer a clear, dated record of what your store did and what was fixed, and when.</p> },
            { q: "My store has a widget. Doesn't that cover it?", a: <p>In the first half of 2026, 831 website accessibility lawsuits named sites that already had a widget installed.<Cite n={1} /> We test with your widget switched on and report what shoppers actually experience.</p> },
            { q: "Is this common?", a: <p>About 6,176 digital accessibility lawsuits are projected for 2026, and 68% name companies under USD 50M in revenue.<Cite n={1} /> Many store owners in your position are small businesses.</p> },
            { q: "Can you send the report to my lawyer?", a: <p>Yes. Tell us in the intake form and we&apos;ll address it to them on your behalf.</p> },
          ]}
        />
        <SourceList items={[sources.usablenetMidyear2026]} />
      </Section>
    </>
  );
}
