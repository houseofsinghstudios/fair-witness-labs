import type { ReactNode } from "react";

type Props = { title: string; updated: string; summary: string[]; children: ReactNode };

/** Layout for legal pages: H1, last updated date, plain summary box, then the full text. */
export function LegalPage({ title, updated, summary, children }: Props) {
  return (
    <div className="page-hero">
      <div className="container prose">
        <span className="section-label">Legal</span>
        <h1>{title}</h1>
        <p className="small">
          Last updated <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
        </p>
        <div className="callout" style={{ margin: "1.5rem 0 2rem" }}>
          <h2 style={{ fontSize: "1.125rem", marginTop: 0 }}>In plain English</h2>
          <ul>
            {summary.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        {children}
      </div>
    </div>
  );
}
