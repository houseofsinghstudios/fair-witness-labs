import type { ReactNode } from "react";
import { ButtonLink } from "./ButtonLink";

type Props = {
  title: ReactNode;
  body?: ReactNode;
  href?: string;
  label?: string;
  children?: ReactNode;
};

/** Dark closing band with a single call to action. */
export function CtaBand({ title, body, href = "/free-check", label = "Get your free check", children }: Props) {
  return (
    <section className="band on-band" aria-labelledby="cta-band-title">
      <div className="container">
        <h2 id="cta-band-title">{title}</h2>
        {body ? <p className="lede" style={{ color: "var(--on-band-soft)" }}>{body}</p> : null}
        <div className="actions">
          <ButtonLink href={href}>{label}</ButtonLink>
          {children}
        </div>
      </div>
    </section>
  );
}
