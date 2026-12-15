"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Arrow } from "@/components/Icons";
import { LOGO_SRC, NAV_LINKS } from "@/lib/site";

/**
 * Sticky site navigation.
 *
 * The static build rendered this from `legacy/assets/site.js` into a
 * `[data-nav]` placeholder. It is now a React client component so the active
 * link can be resolved from the router instead of from `location.pathname`.
 * Markup, class names and the mobile-menu behaviour are unchanged.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Mirror of `currentPage()` in the original site.js, normalised to Next paths.
  const current = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-brand" aria-label="Yolosoftwares home">
          <Image src={LOGO_SRC} alt="Yolosoftwares logo" width={44} height={44} unoptimized />
          <div>
            Yolosoftwares
            <small>you only launch once</small>
          </div>
        </Link>

        <ul className={`nav-links${open ? " open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={link.href === current ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={`nav-cta${open ? " open" : ""}`}>
          <Link href="/contact" className="btn btn--primary" onClick={() => setOpen(false)}>
            Email us
            <Arrow />
          </Link>
        </div>

        <button
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
      </div>
    </nav>
  );
}
