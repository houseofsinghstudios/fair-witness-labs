import type { Source } from "@/lib/sources";

/** Superscript citation number linking to the page's sources list. */
export function Cite({ n }: { n: number }) {
  return (
    <sup className="cite">
      <a href={`#source-${n}`} aria-label={`Source ${n}`}>
        {n}
      </a>
    </sup>
  );
}

/** "Where these numbers come from" block. Order must match the Cite numbers. */
export function SourceList({ items }: { items: Source[] }) {
  return (
    <aside className="sources" aria-labelledby="sources-heading">
      <h2 id="sources-heading">Where these numbers come from</h2>
      <ol>
        {items.map((s, i) => (
          <li key={s.id} id={`source-${i + 1}`}>
            <a href={s.href} rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
