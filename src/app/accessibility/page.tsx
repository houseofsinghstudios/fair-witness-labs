import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Accessibility statement",
  description: "How we hold our own site to WCAG 2.2 Level AA, when we last tested it, and how to tell us about a problem.",
  path: "/accessibility",
});

const LAST_TESTED = "30 November 2026";

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Our accessibility statement"
      updated="2026-11-30"
      summary={[
        "We test other stores' accessibility, so we hold our own site to the same standard.",
        "This site aims to meet WCAG 2.2 Level AA.",
        "If anything here is hard to use, tell us and we will fix what we can.",
      ]}
    >
      <h2>How we check it</h2>
      <p>
        We test this site with a keyboard, VoiceOver and automated scans (axe) before every major change. Last
        tested: {LAST_TESTED}.
      </p>
      <h2>What we know isn&apos;t perfect yet</h2>
      <p>Nothing known as of {LAST_TESTED}.</p>
      <h2>Tell us</h2>
      <p>
        If anything on this site is hard to use, email <a href={`mailto:${site.email}`}>{site.email}</a>. We reply
        within 2 business days, fix what we can, then tell you when it&apos;s done.
      </p>
    </LegalPage>
  );
}
