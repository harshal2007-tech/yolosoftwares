import Link from "next/link";

import { CurrentYear } from "@/components/CurrentYear";
import { NAV_LINKS, SERVICE_LINKS, SOCIAL_LINKS } from "@/lib/site";

/**
 * Site footer.
 *
 * Ported verbatim from the `renderFooter()` template in
 * `legacy/assets/site.js` (the static build injected it into `[data-footer]`).
 */
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>
              Let&apos;s launch
              <br />
              something loud.
            </h3>
            <p>
              Yolosoftwares is a software studio for founders who&apos;d rather ship than stall. Web apps, mobile
              apps, SaaS, landing pages.
            </p>
            <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn--primary">
                Email us
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <h5>Studio</h5>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Services</h5>
            <ul>
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h5>Say hi</h5>
            <ul>
              <li>
                <a href="mailto:hello@yolosoftwares.com">hello@yolosoftwares.com</a>
              </li>
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © <CurrentYear /> Yolosoftwares. <span className="hand">You only launch once.</span>
          </div>
          <div>Built with too much coffee ☕</div>
        </div>
      </div>
    </footer>
  );
}
