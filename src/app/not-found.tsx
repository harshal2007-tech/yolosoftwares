import Link from "next/link";

import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="reveal in">
          <span className="eyebrow">404</span>
          <h1 style={{ marginTop: "20px" }}>
            This page <span className="swash">never launched</span>.
          </h1>
          <p className="page-lede">
            The URL you followed does not exist. Unlike our products, it will not be going live any time soon.
          </p>
          <div style={{ marginTop: "32px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn--primary">
              Back home
              <Arrow />
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              Email us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
