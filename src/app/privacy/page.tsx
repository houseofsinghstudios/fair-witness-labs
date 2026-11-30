import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "What Fair Witness Labs collects, why, how long we keep it, and how to ask us to delete it.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      updated="2026-11-30"
      summary={[
        "We collect what you give us in forms, and what any visitor can see on a public store we test.",
        "We never log in to store admin areas or collect shoppers' personal data during testing.",
        "Free check results are deleted after 30 days; Assurance Report evidence after 12 months, unless you ask otherwise.",
        "This site sets no tracking cookies and runs no analytics.",
        "You can ask to see or delete your data at any time.",
      ]}
    >
      <h2>Who we are</h2>
      <p>
        Fair Witness Labs is a business name of {site.parentCompany}, Toronto, Canada. Contact us about privacy at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>What we collect</h2>
      <p>
        The details you send in our forms (such as your name, email and store address), the emails we exchange,
        and screenshots and recordings of public store pages we test.
      </p>
      <h2>Who processes it for us</h2>
      <p>
        Our website host (Vercel), our email provider, and, when you buy a report, our payment provider (Stripe).
        Card details go directly to Stripe and never reach us.
      </p>
      <h2>Your choices</h2>
      <p>
        Ask us to see, correct or delete your data at any time. If we contacted you about your store and you
        would rather we didn&apos;t, tell us and we won&apos;t contact you again.
      </p>
      <p className="small">
        The full notice, including your rights under California and Canadian privacy law, is being finalised with
        our lawyer and will replace this summary.
      </p>
    </LegalPage>
  );
}
