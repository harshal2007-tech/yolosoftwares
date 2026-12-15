import type { Metadata } from "next";
import Link from "next/link";

import { Arrow } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

import "./services.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Web apps, mobile apps, SaaS builds, and landing pages. Four things, done properly.",
};

type Service = {
  id: string;
  num: string;
  title: string;
  desc: string;
  timeline: string;
  team: string;
  price: string;
  cta: string;
  capabilities: string[];
  visual: "dashboard" | "phone" | "stack" | "landing";
};

const SERVICES: Service[] = [
  {
    id: "web",
    num: "01",
    title: "Web apps",
    desc: "Dashboards. Marketplaces. Internal tools. The stuff you keep opening at 2am to check on. We build them fast, keep them fast, and make sure they don't fall over when users show up.",
    timeline: "4–10 weeks",
    team: "2–3 engineers + design",
    price: "$18k",
    cta: "Start a web app",
    capabilities: [
      "Real-time dashboards",
      "Multi-tenant apps",
      "Marketplaces & two-sided",
      "Internal tooling",
      "Stripe & payments",
      "Complex data flows",
      "Third-party integrations",
      "Migrations from prototypes",
    ],
    visual: "dashboard",
  },
  {
    id: "mobile",
    num: "02",
    title: "Mobile apps",
    desc: "iOS and Android that don't feel like a website in a costume. React Native when it makes sense, native when it doesn't. We ship to the App Store — and get you through review without losing your mind.",
    timeline: "6–14 weeks",
    team: "2 engineers + design",
    price: "$28k",
    cta: "Start a mobile app",
    capabilities: [
      "React Native (Expo)",
      "Native Swift / Kotlin",
      "Push notifications",
      "In-app purchases",
      "Offline-first",
      "App Store submission",
      "HealthKit / Maps / etc.",
      "Web + mobile parity",
    ],
    visual: "phone",
  },
  {
    id: "saas",
    num: "03",
    title: "SaaS builds",
    desc: "Napkin idea to paying users. Auth, billing, dashboards, onboarding, admin panels — the whole spine of a real product. Not a demo, not a proof-of-concept: an actual thing you can charge for.",
    timeline: "8–16 weeks",
    team: "3 engineers + design + PM",
    price: "$42k",
    cta: "Start a SaaS",
    capabilities: [
      "Multi-tenant architecture",
      "Auth & permissions",
      "Stripe subscriptions",
      "Admin panels",
      "Onboarding flows",
      "Usage-based billing",
      "Analytics & events",
      "Email & notifications",
    ],
    visual: "stack",
  },
  {
    id: "landing",
    num: "04",
    title: "Landing pages",
    desc: "The kind that convert. Copy, design, code, live — all in one place. We write the words. We draw the shapes. We ship the site. Two weeks, one URL, zero hand-offs.",
    timeline: "2–3 weeks",
    team: "1 designer + 1 engineer",
    price: "$6k",
    cta: "Start a landing page",
    capabilities: [
      "Product launches",
      "Marketing sites",
      "Waitlists",
      "Framer & Webflow",
      "Custom code (Next.js)",
      "Conversion copywriting",
      "A/B testing setup",
      "Analytics wiring",
    ],
    visual: "landing",
  },
];

const PRICING = [
  {
    tag: "Starter",
    amount: "$6k",
    sub: "One landing page, launched right.",
    items: ["1 landing page", "Copy + design + build", "Analytics wired up", "2 weeks, ship or refund", "30 days of tweaks"],
    featured: false,
  },
  {
    tag: "Most picked",
    amount: "$18k",
    sub: "MVP that could actually charge money.",
    items: [
      "Full web app or mobile app",
      "4–8 week sprint",
      "Auth, DB, hosting, the works",
      "Daily Slack updates",
      "60 days of post-launch support",
    ],
    featured: true,
  },
  {
    tag: "Full launch",
    amount: "$42k",
    sub: "SaaS product ready for real users.",
    items: [
      "Multi-tenant SaaS build",
      "8–16 week engagement",
      "Design system + docs",
      "Billing & onboarding",
      "90 days of support",
    ],
    featured: false,
  },
];

const FAQ = [
  {
    q: "How fast can you actually start?",
    a: 'Usually 1–2 weeks from the first call. We keep a tight backlog on purpose — no 3-month waitlist, but also no "we can start tomorrow" chaos. Book a call and we\'ll tell you honestly.',
    open: true,
  },
  {
    q: "Do you work with non-technical founders?",
    a: "Constantly. Most of our clients are non-technical. We handle the tech decisions, explain them in plain English, and don't make you sit through architecture debates you didn't ask for.",
    open: false,
  },
  {
    q: "What happens after you launch?",
    a: "Every package includes post-launch support (30–90 days depending on tier). After that, we offer light monthly retainers or you take it in-house — we hand over clean code and documentation either way.",
    open: false,
  },
  {
    q: "Can you work with our existing team / codebase?",
    a: "Yes. We do both greenfield builds and augmentations. If you already have engineers, we slot in and complement — not compete.",
    open: false,
  },
  {
    q: "What if my idea isn't fully baked yet?",
    a: "Perfect. We run 1-week discovery sprints ($3k, credited toward the build) to shape scope, sketch flows, and figure out if the thing is even worth building. Most of the time we save you money by cutting features.",
    open: false,
  },
  {
    q: "Do you sign NDAs?",
    a: "Yep. Standard mutual NDA on request, no fuss.",
    open: false,
  },
  {
    q: "Where are you based?",
    a: "Distributed. Core team in Bangalore & Berlin. Clients everywhere from Sydney to San Francisco.",
    open: false,
  },
];

/** Dashboard mock — a fake analytics app UI. */
function DashboardVisual() {
  return (
    <div className="visual-card">
      <div className="visual-header">
        <span />
        <span />
        <span />
        <div className="visual-url">app.northwind.io</div>
      </div>
      <div className="visual-body">
        <div className="v-sidebar">
          <div className="v-sb-item active" />
          <div className="v-sb-item" />
          <div className="v-sb-item" />
          <div className="v-sb-item" />
        </div>
        <div className="v-content">
          <div className="v-row">
            <div className="v-stat">
              <span>Revenue</span>
              <b>$142.8k</b>
            </div>
            <div className="v-stat">
              <span>Users</span>
              <b>2,840</b>
            </div>
            <div className="v-stat">
              <span>Uptime</span>
              <b>99.98%</b>
            </div>
          </div>
          <div className="v-chart">
            <svg viewBox="0 0 300 100" preserveAspectRatio="none">
              <path
                d="M0,80 L30,65 L60,70 L90,45 L120,50 L150,30 L180,35 L210,20 L240,25 L270,10 L300,15 L300,100 L0,100 Z"
                fill="rgba(27,77,255,0.15)"
              />
              <path
                d="M0,80 L30,65 L60,70 L90,45 L120,50 L150,30 L180,35 L210,20 L240,25 L270,10 L300,15"
                stroke="#1B4DFF"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="v-rows">
            <div className="v-item">
              <div className="v-dot" />
              <div className="v-bar" style={{ width: "78%" }} />
              <span>+12%</span>
            </div>
            <div className="v-item">
              <div className="v-dot" />
              <div className="v-bar" style={{ width: "64%" }} />
              <span>+8%</span>
            </div>
            <div className="v-item">
              <div className="v-dot" />
              <div className="v-bar" style={{ width: "52%" }} />
              <span>+5%</span>
            </div>
            <div className="v-item">
              <div className="v-dot" />
              <div className="v-bar" style={{ width: "38%" }} />
              <span>+2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phone mock — a habit-tracker screen. */
function PhoneVisual() {
  return (
    <div className="phone-mock">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="phone-header">
          <span className="hand" style={{ fontSize: "14px" }}>
            Good morning,
          </span>
          <b>Ada.</b>
        </div>
        <div className="phone-card">
          <div className="phone-card-top">
            <span>Today&apos;s goal</span>
            <b>4 / 7</b>
          </div>
          <div className="phone-progress">
            <div style={{ width: "57%" }} />
          </div>
        </div>
        <div className="phone-list">
          <div className="phone-row">
            <div className="phone-check on" />
            <span>Morning walk</span>
          </div>
          <div className="phone-row">
            <div className="phone-check on" />
            <span>Read 20 pages</span>
          </div>
          <div className="phone-row">
            <div className="phone-check on" />
            <span>Deep work · 90m</span>
          </div>
          <div className="phone-row">
            <div className="phone-check on" />
            <span>Cook dinner</span>
          </div>
          <div className="phone-row">
            <div className="phone-check" />
            <span>Evening stretch</span>
          </div>
          <div className="phone-row">
            <div className="phone-check" />
            <span>Journal</span>
          </div>
        </div>
        <div className="phone-fab">+</div>
      </div>
    </div>
  );
}

/** Stacked cards — the "spine" of a SaaS product. */
function StackVisual() {
  return (
    <div className="stack-cards">
      <div className="stack-card stack-1">
        <span className="stack-tag">Billing</span>
        <b>$142.80</b>
        <span className="stack-sub">Next invoice · Aug 1</span>
      </div>
      <div className="stack-card stack-2">
        <span className="stack-tag">Auth</span>
        <b>2,840 users</b>
        <span className="stack-sub">↑ 18% this month</span>
      </div>
      <div className="stack-card stack-3">
        <span className="stack-tag">Onboarding</span>
        <b>68% completion</b>
        <span className="stack-sub">Step 3 of 5</span>
      </div>
      <div className="stack-card stack-4">
        <span className="stack-tag">Admin</span>
        <b>Everything</b>
        <span className="stack-sub">Nothing sneaks past</span>
      </div>
    </div>
  );
}

/** Landing page mock. */
function LandingVisual() {
  return (
    <div className="landing-mock">
      <div className="lm-nav">
        <div className="lm-logo">✦ brand</div>
        <div className="lm-links">
          <span />
          <span />
          <span />
        </div>
        <div className="lm-btn" />
      </div>
      <div className="lm-hero">
        <span className="lm-pill">New · v2.0</span>
        <h5>
          The best thing
          <br />
          you&apos;ll ship this year.
        </h5>
        <p>A short punchy sentence that makes you want to click.</p>
        <div className="lm-cta" />
      </div>
      <div className="lm-grid">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Services</span>
            <h1 style={{ marginTop: "20px" }}>
              Four things.
              <br />
              <span className="swash">Done properly.</span>
            </h1>
            <p className="page-lede">
              We&apos;re not full-service. We&apos;re four-service. Everything we build falls into one of these buckets — and
              we&apos;re really good at all four.
            </p>
          </Reveal>

          <Reveal className="jump-nav">
            {SERVICES.map((service) => (
              <a key={service.id} href={`#${service.id}`}>
                {service.num} · {service.title}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICE BLOCKS */}
      {SERVICES.map((service, index) => (
        <section
          className={`section service-block${index % 2 === 1 ? " section--off" : ""}`}
          id={service.id}
          key={service.id}
        >
          <div className="wrap">
            <div className={`service-block-inner${index % 2 === 1 ? " reversed" : ""}`}>
              <Reveal>
                <div className="service-num-big">{service.num}</div>
                <h2>{service.title}</h2>
                <p className="service-desc">{service.desc}</p>
                <div className="service-list">
                  <div>
                    <b>Timeline</b> · {service.timeline}
                  </div>
                  <div>
                    <b>Team</b> · {service.team}
                  </div>
                  <div>
                    <b>From</b> · {service.price}
                  </div>
                </div>
                <Link href="/contact" className="btn btn--primary" style={{ marginTop: "28px" }}>
                  {service.cta}
                  <Arrow />
                </Link>
              </Reveal>

              <Reveal className="service-visual">
                {service.visual === "dashboard" && <DashboardVisual />}
                {service.visual === "phone" && <PhoneVisual />}
                {service.visual === "stack" && <StackVisual />}
                {service.visual === "landing" && <LandingVisual />}
              </Reveal>
            </div>

            <Reveal className="capabilities">
              <h4 style={{ marginBottom: "24px" }}>What we&apos;re good at:</h4>
              <div className="cap-grid">
                {service.capabilities.map((item) => (
                  <div key={item}>
                    <span className="cap-check">✓</span> {item}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* PRICING */}
      <section className="section" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Packages</span>
              <h2 style={{ marginTop: "16px" }}>
                Pick your <span className="swash">launch pad</span>.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Not fixed pricing — starting points. Every project gets a proper scope after our first call. But here&apos;s
              the neighborhood.
            </Reveal>
          </div>

          <div className="grid-3 pricing-grid">
            {PRICING.map((plan) => (
              <Reveal
                key={plan.tag}
                className={`card price-card${plan.featured ? " card--blue featured" : ""}`}
              >
                <div
                  className="price-tag"
                  style={plan.featured ? { background: "rgba(255,255,255,0.2)", color: "#fff" } : undefined}
                >
                  {plan.tag}
                </div>
                <div className="price-amount">
                  {plan.amount}
                  <span>+</span>
                </div>
                <p className="price-sub">{plan.sub}</p>
                <ul className="price-list">
                  {plan.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={plan.featured ? "btn" : "btn btn--ghost"}
                  style={plan.featured ? { background: "#fff", color: "var(--ink)" } : undefined}
                >
                  Talk to us
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" style={{ textAlign: "center", marginTop: "32px", color: "var(--muted)", fontSize: "14px" }}>
            Prices in USD. Retainers &amp; equity deals available on a case-by-case basis. We invoice weekly, not
            upfront.
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--off" id="faq">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">FAQ</span>
              <h2 style={{ marginTop: "16px" }}>
                Questions people
                <br />
                actually ask.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              If yours isn&apos;t here, just email us. We reply, we promise. Usually within a day.
            </Reveal>
          </div>

          <div className="faq">
            {FAQ.map((item) => (
              <Reveal key={item.q} as="details" className="faq-item" {...(item.open ? { open: true } : {})}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-band-alt">
        <div className="wrap">
          <Reveal className="cta-alt">
            <h2>
              Ready to <span className="swash">actually launch</span>?
            </h2>
            <p>One email. That&apos;s the whole ask.</p>
            <a href="mailto:hello@yolosoftwares.com" className="btn btn--primary btn--big">
              hello@yolosoftwares.com
              <Arrow />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
