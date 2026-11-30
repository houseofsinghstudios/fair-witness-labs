import Link from "next/link";
import { Exhibit } from "@/components/evidence/Exhibit";
import { OnePixel } from "@/components/evidence/EvidenceChain";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Cite, SourceList } from "@/components/ui/Citations";
import { CtaBand } from "@/components/ui/CtaBand";
import { OfferSummary } from "@/components/ui/OfferCards";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { sources } from "@/lib/sources";

export const metadata = pageMetadata({
  title: "Fair Witness Labs | Independent testing for online stores",
  absoluteTitle: true,
  description:
    "Can every shopper buy from your store? We test your checkout by hand, record what we see with dates, and give your developer clear findings. Free check.",
  path: "/",
});

// Order here sets the citation numbers on this page.
const pageSources = [
  sources.webDevAgents,
  sources.seyfarth2026,
  sources.usablenetMidyear2026,
  sources.usablenetJan2026,
  sources.ftc2025,
];

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div className="container hero__grid">
          <div>
            <h1>Can every shopper actually buy from your store?</h1>
            <p className="lede">
              Fair Witness Labs is an independent testing firm for US online stores. We walk your path to
              checkout the way a shopper using a keyboard or screen reader would, and record exactly what we
              see, with the date and time.
            </p>
            <div className="actions">
              <ButtonLink href="/free-check">Get your free check</ButtonLink>
              <Link href="/pricing#assurance-report" className="text-link">
                See what the Assurance Report includes
              </Link>
            </div>
            <p className="hero__note">
              Free. No call. No login to your store. Your private result in about 2 business days.
            </p>
          </div>
          <Exhibit />
        </div>
      </div>

      <Section id="checks" title="Three questions we answer about your store">
        <div className="grid grid--3">
          <article className="card">
            <span className="card__tag">Exhibit A</span>
            <h3>Can they buy?</h3>
            <p>
              We try to get from a product page to checkout using only a keyboard, then with a screen reader.
              We measure what we find against WCAG 2.2 Level AA, the standard most often cited in website
              accessibility claims.
            </p>
          </article>
          <article className="card">
            <span className="card__tag">Exhibit B</span>
            <h3>Does Decline mean decline?</h3>
            <p>
              We click Decline on your cookie banner as a new visitor and record whether ad and analytics tags
              keep sending data.
            </p>
          </article>
          <article className="card">
            <span className="card__tag">Exhibit C</span>
            <h3>Are subscription terms clear?</h3>
            <p>
              If you sell subscribe and save, we check whether the price, how often it bills, that it renews,
              and how to cancel are shown before checkout.
            </p>
          </article>
        </div>
        <p className="small" style={{ marginTop: "1.5rem" }}>
          The same page structure that screen readers rely on is one of the ways AI shopping assistants read
          your store.
          <Cite n={1} /> A checkout that a screen reader can&apos;t get through may confuse them too.
        </p>
      </Section>

      <Section id="why-now" title="Why owners are asking for a dated record now" surface>
        <ul className="facts">
          <li>
            Federal website accessibility lawsuits reached <strong>3,117 in 2025, up 27%</strong> on the year
            before.
            <Cite n={2} />
          </li>
          <li>
            About <strong>6,176</strong> digital accessibility lawsuits are projected for 2026.{" "}
            <strong>79%</strong> name online stores and <strong>68%</strong> name companies under USD 50M in
            revenue.
            <Cite n={3} />
          </li>
          <li>
            In the first half of 2026, <strong>831</strong> of those lawsuits named websites that already had
            an accessibility widget installed.
            <Cite n={3} />
          </li>
          <li>
            Almost half of federal website accessibility cases in 2025 named companies that had been sued
            before.
            <Cite n={4} />
          </li>
        </ul>
        <p style={{ marginTop: "1.5rem" }}>
          None of this means your store has a problem. It means a clear, dated record of what your checkout did,
          and when, is worth having before anyone asks for it.
        </p>
      </Section>

      <Section id="independence" title="We test. Your developer fixes.">
        <div className="split">
          <p className="pull">We don&apos;t fix your site, so we can tell you the truth about it.</p>
          <div>
            <p>
              We never replace your developer or agency. We don&apos;t sell fixes, widgets, apps or code. So we
              have no reason to find problems that aren&apos;t there, and no reason to hide the ones that are.
            </p>
            <p>
              Every finding comes with plain guidance your developer can act on. When they&apos;ve made the
              change, we test again and record their fix with a new date.
            </p>
            <p>
              <Link href="/agencies" className="text-link">
                Are you a developer or agency? Here&apos;s how we work with you
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section id="evidence-chain" title="Any change to our evidence can be detected. Including by us." surface>
        <div className="split">
          <div>
            <p>
              Every recording and screenshot gets a digital fingerprint the moment we capture it. The list of
              fingerprints is then independently timestamped by an outside service, so the time doesn&apos;t rest
              on our word either.
            </p>
            <p>
              If anyone edits a file later, its fingerprint stops matching the one in your report. You can check
              any file yourself, in your own browser.
            </p>
            <div className="actions" style={{ marginTop: "1.25rem" }}>
              <Link href="/verify" className="text-link">Check a file</Link>
              <Link href="/how-it-works#evidence-chain" className="text-link">How the evidence chain works</Link>
            </div>
          </div>
          <OnePixel />
        </div>
      </Section>

      <Section id="steps" title="From store address to dated record in three steps">
        <ol className="steps">
          <li>
            <div>
              <h3>Tell us your store address.</h3>
              <p>Two minutes. No call, no store login.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>A person tests your store by hand.</h3>
              <p>Home, a product, cart and the start of checkout, screen recorded with the time showing.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>You get a private one page result.</h3>
              <p>
                Three plain answers and your top three findings with screenshots. Forward it to your developer
                as is.
              </p>
            </div>
          </li>
        </ol>
        <div className="actions">
          <ButtonLink href="/free-check">Get your free check</ButtonLink>
          <Link href="/how-it-works" className="text-link">
            Read the full method
          </Link>
        </div>
      </Section>

      <Section id="offers" title="Start free. Go deeper when it's useful." surface>
        <OfferSummary />
        <p className="small" style={{ marginTop: "1.25rem" }}>
          Monthly monitoring is coming soon. Ask about it when you order.
        </p>
      </Section>

      <Section id="never" title="What we'll never tell you">
        <p>
          We will never tell you your store is safe, certified or protected. No honest tester can. We tell you
          what we saw, on what date, with the recording to prove it.
        </p>
        <p>
          That line matters. In 2025 the US Federal Trade Commission ordered a well known accessibility widget
          company to pay USD 1M over claims about what its product could do.
          <Cite n={5} />
        </p>
      </Section>

      <div className="section">
        <div className="container">
          <Link href="/demand-letter" className="banner-link">
            Received a demand letter about your website? Talk to your lawyer first, then{" "}
            <span>read how independent testing can help</span>.
          </Link>
          <SourceList items={pageSources} />
        </div>
      </div>

      <CtaBand
        title="See your store the way a tester does."
        body="Your first result is free, private, and yours to keep or delete."
      />
    </>
  );
}
