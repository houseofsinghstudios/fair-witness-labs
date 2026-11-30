import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of service",
  description: "The terms for Fair Witness Labs free checks, Assurance Reports and Managed Assurance.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="2026-11-30"
      summary={[
        "We test and report what we observe. We don't fix stores and don't give legal advice.",
        "Results and reports describe the pages, dates and tools stated in them, and nothing more.",
        "No result or report states that a store meets any law or standard.",
        "You confirm you're allowed to request testing of the store.",
        "Payment, refunds and retest terms are set out below.",
      ]}
    >
      <h2>Refunds</h2>
      <p>
        If we haven&apos;t started testing, we refund in full. Once testing has started, we deliver the report. If
        we can&apos;t test your store at all (for example it&apos;s password protected), we refund in full.
      </p>
      <h2>Full terms</h2>
      <p>
        The complete terms are being reviewed by our lawyer and will be published here before paid reports open.
        Questions in the meantime: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
