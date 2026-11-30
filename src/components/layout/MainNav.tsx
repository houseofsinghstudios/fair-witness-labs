"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/lib/site";

/**
 * Client component: needed only for the mobile "Menu" toggle and to mark the current page.
 * Desktop shows the links inline; below 64rem they collapse behind a labelled button.
 */
export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="nav" aria-label="Main">
      <button
        ref={buttonRef}
        type="button"
        className="btn btn--secondary nav__toggle"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((v) => !v)}
      >
        Menu
      </button>
      <div id="main-menu" className="nav__panel" data-open={open}>
        <ul className="nav__list">
          {mainNav.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav__link"
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/free-check" className="btn btn--primary mobile-cta">
          Get your free check
        </Link>
      </div>
      <Link href="/free-check" className="btn btn--primary nav__cta">
        Get your free check
      </Link>
    </nav>
  );
}
