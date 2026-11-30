import { Cite, SourceList } from "@/components/ui/Citations";
import { CtaBand } from "@/components/ui/CtaBand";
import { Transcript, exampleSession } from "@/components/evidence/Transcript";
import { EvidenceChain, OnePixel } from "@/components/evidence/EvidenceChain";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { sources } from "@/lib/sources";

export const metadata = pageMetadata({
  title: "How we test your checkout by hand",
  description:
    "A person walks your store with a keyboard and screen reader, checks cookie Decline and subscription terms, and records every step with the date and time.",
  path: "/how-it-works",
});

const path = ["Home", "Collection", "Product", "Cart", "Start of checkout"];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="What we test, how we test it, and what we write down"
        subhead="A person tests your store the way real shoppers do, records every step with the time showing, and tells you plainly what happened."
      />

      <Section id="path" title="We test the path that makes you money">
        <p>
          Your shoppers don&apos;t read your whole site. They land, pick a product, add it to cart and check out.
          That&apos;s the path we test first, because a barrier there stops a sale.
        </p>
        <ol className="path" aria-label="The buying path we test, in order">
          {path.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </Section>

      <Section id="checks" title="Three checks, explained" surface>
        <div className="grid grid--3">
          <article className="card">
            <h3>Can they buy?</h3>
            <p><strong>What we do:</strong> we move through your store using only a keyboard (Tab, Enter, arrow keys), then again with VoiceOver, the screen reader built into Apple devices. We also zoom to 200% and check the page still works.</p>
            <p><strong>What we look for:</strong> can a shopper choose options like size or colour, add to cart, open the cart and reach checkout? Are buttons and images described? Does anything trap the keyboard?</p>
            <p><strong>What we measure against:</strong> WCAG 2.2 Level AA, the Web Content Accessibility Guidelines, which are the standard most often cited in website accessibility claims.</p>
          </article>
          <article className="card">
            <h3>Does Decline mean decline?</h3>
            <p><strong>What we do:</strong> we open your store as a brand new visitor with a clean browser, click Decline or Reject on your cookie banner, then keep shopping while recording the network traffic.</p>
            <p><strong>What we look for:</strong> whether ad and analytics tags (for example Meta, TikTok or Google) keep sending data after Decline, and at what time.</p>
          </article>
          <article className="card">
            <h3>Are subscription terms clear?</h3>
            <p><strong>What we do:</strong> if you sell subscribe and save, we look at the subscribe option the way a new subscriber sees it.</p>
            <p>
              <strong>What we look for:</strong> the price, how often it bills, that it renews until cancelled, and how to cancel, shown near the subscribe option before checkout. Since 1 July 2025, California&apos;s automatic renewal law requires that customers who sign up online can also cancel online.
              <Cite n={1} />
            </p>
          </article>
        </div>
      </Section>

      <Section id="evidence" title="What we saw, when we saw it, with the recording to prove it">
        <div className="split">
        <div>
        <p>
          Alongside the screen recording, we write down every key press and everything the screen reader said,
          to the second. Here is what that looks like when a shopper gets stuck.
        </p>
        <ul className="facts">
          <li>Every step is screen recorded with the date and time visible.</li>
          <li>Every screenshot and recording gets a digital fingerprint and is independently timestamped. <Link href="#evidence-chain">How that works</Link>.</li>
          <li>Every report has a scope statement: which pages, which dates, which browsers and tools, and what we didn&apos;t test.</li>
          <li>The report is signed by the person who did the testing.</li>
        </ul>
        </div>
        <Transcript {...exampleSession} />
        </div>
      </Section>

      <Section id="evidence-chain" title="The evidence chain: how you can tell nothing was changed" surface>
        <p>
          A record is only useful if nobody can quietly rewrite it, including us. So every file goes through the
          same four steps, in this order, before it reaches your report.
        </p>
        <EvidenceChain />
        <div className="split" style={{ marginTop: "3.5rem" }}>
          <div>
            <h3>What a fingerprint is</h3>
            <p>
              A SHA 256 fingerprint is a 64 character code calculated from every byte of a file. The same file
              always gives the same code. Change anything, even one pixel or one frame, and the code is completely
              different. It&apos;s the same method banks and software companies use to check files.
            </p>
            <h3>Why an outside timestamp</h3>
            <p>
              A fingerprint shows a file hasn&apos;t changed since the list was made. The timestamp shows when the
              list was made. Because an independent service signs that time, it doesn&apos;t depend on our clock or
              our word.
            </p>
            <h3>What it can&apos;t tell you</h3>
            <p>
              It shows the files are the ones we captured, at the time shown. It doesn&apos;t make a finding right
              or wrong, and it isn&apos;t a legal opinion on how evidence is used. That&apos;s for your lawyer.
            </p>
            <p>
              <Link href="/verify" className="text-link">Check a file from your report</Link>
            </p>
          </div>
          <OnePixel />
        </div>
      </Section>

      <Section id="people-ai" title="A person tests. AI helps with the paperwork.">
        <p>
          A person runs every test by hand and checks every finding before it reaches you. We use AI to help
          organise evidence and draft plain English write ups. Nothing reaches you that a person hasn&apos;t checked.
        </p>
      </Section>

      <Section id="never-do" title="What we never do on your store" surface>
        <ul>
          <li>Log in to your store admin</li>
          <li>Enter payment details or place real orders</li>
          <li>Try to get past security or bot protection</li>
          <li>Change anything on your store</li>
          <li>Share your result with anyone but you and the people you choose</li>
        </ul>
      </Section>

      <Section id="independence" title="Why we don't fix what we find">
        <p>
          An auditor doesn&apos;t keep the books they check. In the same way, we don&apos;t fix the stores we test.
          We don&apos;t sell code, widgets or apps, and we don&apos;t take a cut from anyone who does.
        </p>
        <p>
          That means two things for you. Our findings have no sales motive behind them. And your developer or
          agency stays in charge of your store. When they fix something, we retest it and record their fix with a
          new date.
        </p>
        <p className="pull">We test. Your developer fixes.</p>
      </Section>

      <Section id="limits" title="What testing can't tell you" surface>
        <p>
          No test covers every page, device and shopper. A result describes what we saw on the dates shown; your
          store may change the next day. And no tester can tell you whether your store meets the law. That&apos;s
          a question for a lawyer. What we give you is the facts they&apos;d ask for.
        </p>
        <SourceList items={[sources.wsgrAutoRenewal]} />
      </Section>

      <CtaBand title="See the method on your own store." />
    </>
  );
}
