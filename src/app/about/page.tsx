import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us, independent testers",
  description:
    "A fair witness reports only what they saw. That's our whole method: independent testing of online stores, dated evidence, and no fixes to sell, ever.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A fair witness reports only what they saw."
        subhead="That idea is our name, our method and our promise."
      />

      <Section id="name" label="01 / The name" title="Where the name comes from" flush>
        <p>
          In Robert Heinlein&apos;s novel <cite>Stranger in a Strange Land</cite>, a Fair Witness is a person trained
          to observe and report exactly what they saw, with no guesses and no opinions. Asked what colour a house
          is, a Fair Witness answers, &ldquo;It&apos;s white on this side.&rdquo;
        </p>
        <p>
          That&apos;s how we test online stores. We tell you what we saw, on which page, at what time, with the
          recording to prove it. We don&apos;t guess at what we didn&apos;t test, and we don&apos;t tell you what the
          law says. Honest, specific and limited to the facts.
        </p>
      </Section>

      <Section id="rules" label="02 / Principles" title="Four rules we work by" surface>
        <ol className="steps">
          <li><div><h3>Facts, not verdicts.</h3><p>We describe what happened. We never call a store safe, certified or anything else we can&apos;t observe.</p></div></li>
          <li><div><h3>We don&apos;t fix what we test.</h3><p>No code, widgets or apps for sale. That&apos;s what keeps our findings honest.</p></div></li>
          <li><div><h3>Developers are the heroes.</h3><p>Your developer or agency makes your store better. We make their work visible, with dates.</p></div></li>
          <li><div><h3>Evidence that can&apos;t be rewritten.</h3><p>Every recording is dated and fingerprinted, because a record is only useful if no one can change it later.</p></div></li>
        </ol>
      </Section>

      <Section id="who" label="03 / People" title="Who tests your store">
        <p>
          <strong>Maninder Singh, lead tester.</strong> Maninder has spent his career as a creative director and
          designer of websites and customer journeys, including the paths shoppers take to buy. At Fair Witness
          Labs he tests stores by hand and signs every report he tests.
        </p>
        <p>
          Fair Witness Labs is a business name of House of Singh Studios Inc., based in Toronto, Canada. We test
          stores that sell to shoppers in the United States.
        </p>
      </Section>

      <Section id="ai" label="04 / AI" title="Where AI fits" surface>
        <p>
          AI helps us organise evidence and draft plain English write ups, so we can test more stores carefully. A
          person does the testing, checks every finding and signs the report. AI never decides what goes in your
          result.
        </p>
      </Section>

      <CtaBand title="See what a fair witness sees on your store." />
    </>
  );
}
