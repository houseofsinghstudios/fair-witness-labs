import type { ReactNode } from "react";

export type FaqItem = { q: string; a: ReactNode };

/** Native disclosure widgets: keyboard and screen reader support with no JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary>{item.q}</summary>
          <div className="faq-item__body">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
