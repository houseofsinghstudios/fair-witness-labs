import { LegalPage } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description: "What our results and reports are, and what they are not.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="2026-11-30"
      summary={[
        "We are a testing firm, not a law firm, and nothing we publish or send is legal advice.",
        "A result or report describes what we observed on the pages, dates and tools stated in it.",
        "Stores change. What we saw may not reflect the store after our test dates.",
        "No result or report states that a store meets any law or standard.",
      ]}
    >
      <h2>Statistics on this site</h2>
      <p>
        Figures on this site come from the public sources linked beside them. Some sources sell accessibility
        services, and we say so where that applies. We check each figure before publishing and update it if the
        source changes.
      </p>
      <h2>Legal questions</h2>
      <p>If you have a legal question about your store, please speak to a lawyer.</p>
    </LegalPage>
  );
}
