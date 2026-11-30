import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-hero">
      <div className="container">
        <span className="section-label">404</span>
        <h1>We can&apos;t find that page.</h1>
        <p className="lede">
          It may have moved, or the link may have a typo. If you were looking for your result, use the link in your
          email.
        </p>
        <div className="actions">
          <ButtonLink href="/" variant="secondary">Go to home</ButtonLink>
          <ButtonLink href="/free-check">Get your free check</ButtonLink>
        </div>
      </div>
    </div>
  );
}
