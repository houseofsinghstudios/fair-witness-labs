import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

/** A link styled as a button. Internal links use Next.js Link; external ones a plain anchor. */
export function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** The primary call to action used across the site. */
export function FreeCheckButton({ label = "Get your free check", variant = "primary" as const }) {
  return (
    <ButtonLink href="/free-check" variant={variant}>
      {label}
    </ButtonLink>
  );
}
