/**
 * Shared, static site data.
 *
 * Ported 1:1 from `legacy/assets/site.js` (nav + footer link lists) and the
 * original hand-written HTML pages. Keeping the data in one place mirrors the
 * old `NAV_LINKS` constant that the vanilla-JS build used to inject the nav.
 */

export type NavLink = {
  href: string;
  label: string;
};

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SERVICE_LINKS: NavLink[] = [
  { href: "/services#web", label: "Web apps" },
  { href: "/services#mobile", label: "Mobile apps" },
  { href: "/services#saas", label: "SaaS builds" },
  { href: "/services#landing", label: "Landing pages" },
];

export const SOCIAL_LINKS: NavLink[] = [
  { href: "#", label: "Twitter / X" },
  { href: "#", label: "LinkedIn" },
  { href: "#", label: "Instagram" },
];

export const EMAIL = "hello@yolosoftwares.com";

/** Logo path in `public/`. */
export const LOGO_SRC = "/yolo-logo.png";
