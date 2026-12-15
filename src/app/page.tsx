import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { Arrow } from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { Mock } from "@/components/Mock";
import { Reveal } from "@/components/Reveal";
import { LOGO_SRC } from "@/lib/site";

import "./home.css";

export const metadata: Metadata = {
  title: "Yolosoftwares — You Only Launch Once",
  description:
    "Yolosoftwares is a software studio for founders who'd rather ship than stall. Web apps, mobile apps, SaaS, landing pages. You only launch once.",
};

const SERVICES = [
  {
    num: "01",
    title: "Web apps",
    body: "Dashboards, marketplaces, tools founders lose sleep over. React + a spine.",
    tags: ["React", "Next.js", "Postgres", "Stripe"],
    href: "/services#web",
  },
  {
    num: "02",
    title: "Mobile apps",
    body: "iOS & Android that don't feel like a website in a costume. Native where it counts.",
    tags: ["React Native", "Swift", "Kotlin", "Expo"],
    href: "/services#mobile",
  },
  {
    num: "03",
    title: "SaaS builds",
    body: 'From "napkin idea" to paying users. Auth, billing, dashboards, the works.',
    tags: ["Multi-tenant", "Auth", "Billing", "Analytics"],
    href: "/services#saas",
  },
  {
    num: "04",
    title: "Landing pages",
    body: "The kind that convert, not the kind that just exist. Copy, design, code, live.",
    tags: ["Framer", "Webflow", "Custom code", "A/B testing"],
    href: "/services#landing",
  },
];

const PROCESS = [
  {
    num: "01",
    title: "Sniff test",
    body: "A 45-min call. We figure out if we're the right studio for you. If not, we say so.",
    chip: "Week 0",
  },
  {
    num: "02",
    title: "Scope & sketch",
    body: "Tight spec, wireframes, roadmap. You approve, we build. No moving goalposts.",
    chip: "Week 1",
  },
  {
    num: "03",
    title: "Build loud",
    body: "Daily updates in Slack. Live staging. You see progress before you can miss it.",
    chip: "Week 2–3",
  },
  {
    num: "04",
    title: "Launch it",
    body: "Ship, monitor, tune. Because if you're going to launch, you might as well launch once.",
    chip: "Week 4",
  },
];

const WORK = [
  { mock: "dash" as const, c1: "#DCE5FF", c2: "#F4F6FF", tag: "SaaS · Dashboard", title: "Northwind Ops" },
  { mock: "mobile" as const, c1: "#B9CBFF", c2: "#EEF2FF", tag: "Mobile · iOS & Android", title: "Peachy Habits" },
  { mock: "landing" as const, c1: "#8AA7FF", c2: "#DDE5FF", tag: "Landing · Product launch", title: "Orbital.ai" },
  { mock: "app" as const, c1: "#E4EAFF", c2: "#FFFFFF", tag: "Web app · Marketplace", title: "Saltwater" },
  { mock: "editor" as const, c1: "#C7D4FF", c2: "#EDF1FF", tag: "SaaS · Content tool", title: "Lumen & Co." },
  { mock: "chart" as const, c1: "#9DB4FF", c2: "#E5EBFF", tag: "Web app · Analytics", title: "Firefly Labs" },
];

const TESTIMONIALS = [
  {
    quote:
      "They shipped our MVP in 4 weeks flat. We got our first paying customer 6 days after launch. I still don't fully believe it.",
    initials: "RS",
    bg: "#DCE5FF",
    name: "Riya Shah",
    role: "Founder, Peachy Habits",
  },
  {
    quote:
      "Every other agency wanted six months and a phased rollout. Yolo just… built it. Loudly. On time. Weirdly fun.",
    initials: "MK",
    bg: "#B9CBFF",
    name: "Marcus Klein",
    role: "CEO, Northwind",
  },
  {
    quote:
      "The daily Slack updates ruined every other vendor for me. I now expect this level of transparency and nobody else delivers.",
    initials: "AT",
    bg: "#8AA7FF",
    name: "Ada Tran",
    role: "Product Lead, Orbital.ai",
  },
];

const POSTS = [
  {
    chip: "Playbook",
    title: "Why 4-week MVPs beat 4-month ones.",
    body: "A short defense of scoping small, shipping fast, and letting reality tell you what to build next.",
    meta: "6 min read · Jun 2026",
  },
  {
    chip: "Engineering",
    title: "The tiny stack we default to.",
    body: "What we reach for on day one — and the boring reasons boring choices still win in 2026.",
    meta: "8 min read · May 2026",
  },
  {
    chip: "Studio",
    title: "How we say no (and mean it).",
    body: "Saying no to bad-fit projects is the single highest-leverage thing a small studio can do.",
    meta: "5 min read · Apr 2026",
  },
];

const LOGOS = [
  "NORTHWIND",
  "Lumen&Co",
  "Peachy.",
  "ORBITAL",
  "saltwater",
  "Firefly Labs",
  "MOONSHOT",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-inner">
          <Reveal className="hero-tags">
            <span className="badge">
              <span className="pulse" /> Booking Q3 · 2 slots left
            </span>
            <span className="chip">
              <span className="dot" /> Est. 2021 · A software studio
            </span>
          </Reveal>

          <Reveal as="h1" className="hero-title">
            You only
            <br />
            <span className="hero-title-row">
              <span className="swash">launch</span>
              <Image
                className="hero-logo"
                src={LOGO_SRC}
                alt="Yolosoftwares"
                width={180}
                height={180}
                unoptimized
                preload
              />
            </span>
            <span className="hand hero-hand">once.</span>
          </Reveal>

          <Reveal className="hero-row">
            <p className="hero-lede">
              Yolosoftwares is a tiny, loud software studio.
              <br />
              We build <b>web apps</b>, <b>mobile apps</b>, <b>SaaS products</b> and <b>landing pages</b>{" "}
              for founders who&apos;d rather ship than stall.
            </p>
            <div className="hero-cta">
              <Link href="/contact" className="btn btn--primary">
                Email us
                <Arrow />
              </Link>
              <Link href="/work" className="btn btn--ghost">
                See our work
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-stats">
            <div>
              <b>40+</b>
              <span>launches shipped</span>
            </div>
            <div>
              <b>4wk</b>
              <span>avg. MVP timeline</span>
            </div>
            <div>
              <b>12</b>
              <span>countries served</span>
            </div>
            <div>
              <b>100%</b>
              <span>founder-focused</span>
            </div>
          </Reveal>
        </div>

        {/* decorative rocket streak */}
        <svg className="hero-streak" viewBox="0 0 1400 200" fill="none" aria-hidden="true">
          <path
            d="M0 140 C 300 60, 600 60, 900 100 S 1200 180, 1400 100"
            stroke="#1B4DFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 12"
          />
        </svg>
      </section>

      {/* MARQUEE */}
      <Marquee />

      {/* LOGOS / SOCIAL PROOF */}
      <section className="section section--tight logos">
        <div className="wrap">
          <Reveal as="p" className="logos-label">
            Trusted by founders, indie hackers, and one very brave dentist.
          </Reveal>
          <Reveal className="logos-row">
            {LOGOS.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--off" id="services">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What we build</span>
              <h2 style={{ marginTop: "16px" }}>
                Software that <span className="swash">actually launches</span>.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Four things, done properly. No offshore chaos, no &quot;let me get back to you next Thursday&quot;. We scope
              tight and ship loud.
            </Reveal>
          </div>

          <div className="grid-2 services-grid">
            {SERVICES.map((service) => (
              <Reveal as="a" key={service.num} href={service.href} className="card service">
                <div className="service-num">{service.num}</div>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="service-arrow">→</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" id="process">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">How we work</span>
              <h2 style={{ marginTop: "16px" }}>
                Four weeks. <span className="hand">One shot.</span>
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Most agencies &quot;onboard&quot; for three weeks. We&apos;re already shipping by then. Our sprints are short,
              honest, and painfully transparent.
            </Reveal>
          </div>

          <div className="process">
            {PROCESS.map((step) => (
              <Reveal className="process-step" key={step.num}>
                <div className="bignum">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className="chip">
                  <span className="dot" /> {step.chip}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK PREVIEW */}
      <section className="section section--blue" id="work">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Selected work</span>
              <h2 style={{ marginTop: "16px", color: "#fff" }}>
                Things we shipped
                <br />
                and are proud of.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede" style={{ color: "rgba(255,255,255,0.85)" }}>
              A slice of recent launches. Real projects will replace these placeholders as they go live.
            </Reveal>
          </div>

          <div className="grid-3 work-grid">
            {WORK.map((item) => (
              <Reveal className="work-card" key={item.title}>
                <div className="work-thumb" style={{ "--c1": item.c1, "--c2": item.c2 } as CSSProperties}>
                  <Mock kind={item.mock} />
                </div>
                <div className="work-meta">
                  <span>{item.tag}</span>
                  <h4>{item.title}</h4>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ marginTop: "48px", textAlign: "center" }}>
            <Link href="/work" className="btn" style={{ background: "#fff", color: "var(--ink)" }}>
              See all work
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Kind words</span>
              <h2 style={{ marginTop: "16px" }}>
                Founders who <span className="swash">actually launched</span>.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Real quotes, real projects, real relief that the thing finally went live.
            </Reveal>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((item) => (
              <Reveal className="card testimonial" key={item.name}>
                <div className="quote-mark">&quot;</div>
                <p>{item.quote}</p>
                <div className="who">
                  <div className="avatar" style={{ background: item.bg }}>
                    {item.initials}
                  </div>
                  <div>
                    <b>{item.name}</b>
                    <span>{item.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG TEASER */}
      <section className="section section--off">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Field notes</span>
              <h2 style={{ marginTop: "16px" }}>
                Things we wrote
                <br />
                while shipping.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Short posts. No fluff. Written by the humans doing the work, not a marketing team pretending to.
            </Reveal>
          </div>

          <div className="grid-3">
            {POSTS.map((post) => (
              <Reveal as="a" key={post.title} href="#" className="card blog">
                <span className="chip">
                  <span className="dot" /> {post.chip}
                </span>
                <h3 style={{ marginTop: "20px" }}>{post.title}</h3>
                <p>{post.body}</p>
                <div className="blog-meta">{post.meta}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="section cta-band">
        <div className="wrap">
          <Reveal className="cta-inner">
            <div>
              <span className="hand" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>
                psst —
              </span>
              <h2>
                Got a thing to
                <br />
                launch? <span className="swash">Let&apos;s go.</span>
              </h2>
              <p className="lede">
                One email. A short reply. A 45-minute call. That&apos;s it. If we&apos;re a fit, we&apos;ll tell you.
                If we&apos;re not, we&apos;ll point you somewhere better.
              </p>
            </div>
            <div className="cta-actions">
              <a href="mailto:hello@yolosoftwares.com" className="btn btn--primary btn--big">
                hello@yolosoftwares.com
                <Arrow />
              </a>
              <Link href="/contact" className="btn btn--ghost">
                Or use the form →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
