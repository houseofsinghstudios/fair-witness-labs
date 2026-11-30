import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subhead?: ReactNode;
  children?: ReactNode;
};

/** Top of an inner page: the page's only H1. */
export function PageHero({ eyebrow, title, subhead, children }: Props) {
  return (
    <div className="page-hero">
      <div className="container">
        {eyebrow ? <span className="section-label">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {subhead ? <p className="lede">{subhead}</p> : null}
        {children}
      </div>
    </div>
  );
}
