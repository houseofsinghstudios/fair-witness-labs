import Link from "next/link";
import { SiteForm } from "@/components/forms/SiteForm";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Free checkout accessibility check",
  description:
    "A person tests your store's path to checkout by hand, plus cookie Decline and subscription terms. Private one page result, free, no store login needed.",
  path: "/free-check",
});

export default function FreeCheckPage() {
  return (
    <>
      <PageHero
        eyebrow="Free check"
        title={<>Get your free &ldquo;Can they buy?&rdquo; check</>}
        subhead="A person tests your store by hand and sends you a private one page result. Free, no call, no login to your store."
      />
      <section className="section" aria-labelledby="request-title">
        <div className="container split">
          <div>
            <h2 id="get-title" style={{ fontSize: "1.375rem" }}>What you get</h2>
            <ul>
              <li>
                Three plain answers: can a keyboard or screen reader shopper reach checkout, does Decline stop
                tracking, are subscription terms clear
              </li>
              <li>Your top three findings, each with a timestamped screenshot</li>
              <li>Guidance your developer can act on</li>
            </ul>
            <p className="small">
              Your result usually arrives in about 2 business days. <Link href="/how-it-works">See how we test</Link>.
            </p>
          </div>
          <div>
            <h2 id="request-title" style={{ fontSize: "1.375rem" }}>Request your check</h2>
            <SiteForm
              formKey="free-check"
              afterSubmit={
                <>
                  We only test what any shopper can see. Your result is private. Not legal advice. By sending
                  this you agree to our <Link href="/terms">Terms</Link>.
                </>
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}
