import { SiteForm } from "@/components/forms/SiteForm";
import { PageHero } from "@/components/ui/PageHero";
import { forms } from "@/lib/forms/definitions";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Questions about a result, a report or working with us? Write to the lead tester directly. We reply within 1 business day.",
  path: "/contact",
});

const topics = forms.contact.fields.find((f) => f.name === "topic")?.options?.map((o) => o.value) ?? [];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const initialValues: Record<string, string> = topic && topics.includes(topic) ? { topic } : {};
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the person who tests your store"
        subhead="No sales team. Your message goes to the lead tester. We reply within 1 business day, Monday to Friday, US Eastern Time."
      />
      <section className="section section--flush" aria-labelledby="contact-form-title">
        <div className="container split">
          <div>
            <h2 id="other-ways" style={{ fontSize: "1.375rem" }}>Other ways</h2>
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            {site.postalAddress ? <p>Post: {site.postalAddress}</p> : null}
          </div>
          <div>
            <h2 id="contact-form-title" style={{ fontSize: "1.375rem" }}>Send a message</h2>
            <SiteForm
              formKey="contact"
              initialValues={initialValues}
              afterSubmit="Please don't send passwords or legal letters through this form."
            />
          </div>
        </div>
      </section>
    </>
  );
}
