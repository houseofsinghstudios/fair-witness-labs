import type { ReactNode } from "react";

type Props = {
  id: string;
  title: ReactNode;
  label?: string;
  intro?: ReactNode;
  children?: ReactNode;
  surface?: boolean;
  flush?: boolean;
};

/** A page section with an H2, labelled for assistive tech by its heading. */
export function Section({ id, title, label, intro, children, surface, flush }: Props) {
  const cls = ["section", surface && "section--surface", flush && "section--flush"]
    .filter(Boolean)
    .join(" ");
  return (
    <section className={cls} aria-labelledby={`${id}-title`}>
      <div className="container">
        {label ? <span className="section-label">{label}</span> : null}
        <h2 id={`${id}-title`}>{title}</h2>
        {intro ? <div className="lede">{intro}</div> : null}
        {children ? <div style={{ marginTop: "2rem" }}>{children}</div> : null}
      </div>
    </section>
  );
}
