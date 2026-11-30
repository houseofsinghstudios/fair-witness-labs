import Link from "next/link";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{site.name}</p>
            <p className="small" style={{ marginBottom: "0.25rem" }}>{site.tagline}</p>
            <p className="small">{site.signature}</p>
            <p className="small">
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          {footerNav.map((group) => (
            <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
              <h2 id={`footer-${group.title}`}>{group.title}</h2>
              <ul>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-footer__legal">
          <p>
            {site.name} is an independent testing service and a business name of {site.parentCompany}
            {site.postalAddress ? `, ${site.postalAddress}` : ", Toronto, Canada"}. We are not a law firm and do
            not give legal advice. Results describe what we observed on the dates shown and may not reflect
            later changes to a store.
          </p>
          <p>© {year} {site.parentCompany}</p>
        </div>
      </div>
    </footer>
  );
}
