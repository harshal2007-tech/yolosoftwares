import type { Metadata } from "next";
import Link from "next/link";

import { Arrow } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { WorkBrowser, WorkFilterBar, type WorkEntry } from "@/components/WorkBrowser";

import "./work.css";

export const metadata: Metadata = {
  title: "Work",
  description: "Recent launches from Yolosoftwares. Web apps, mobile apps, SaaS products, landing pages.",
};

const ENTRIES: WorkEntry[] = [
  {
    title: "Northwind Ops",
    cat: "saas",
    year: "2026",
    tags: ["SaaS", "Dashboard", "Fintech"],
    body: "A revenue ops dashboard for a Series A fintech. 40+ integrations, one clean view. Shipped in 11 weeks.",
    stats: [
      { value: "11wk", label: "build time" },
      { value: "+42%", label: "team efficiency" },
      { value: "2.8k", label: "daily users" },
    ],
    mock: "dash",
    c1: "#DCE5FF",
    c2: "#F4F6FF",
  },
  {
    title: "Peachy Habits",
    cat: "mobile",
    year: "2026",
    tags: ["Mobile", "iOS & Android", "Habits"],
    body: "A habit tracker that doesn't shame you. iOS + Android, offline-first, launched to 12k downloads in month one.",
    stats: [
      { value: "8wk", label: "build time" },
      { value: "4.8★", label: "App Store rating" },
      { value: "12k", label: "month-1 downloads" },
    ],
    mock: "mobile",
    c1: "#B9CBFF",
    c2: "#EEF2FF",
  },
  {
    title: "Orbital.ai",
    cat: "landing",
    year: "2026",
    tags: ["Landing", "Product launch", "AI"],
    body: "Launch site for an AI observability tool. Copy, design, code, live. 2 weeks. 8.2% waitlist conversion.",
    stats: [
      { value: "2wk", label: "build time" },
      { value: "8.2%", label: "conversion rate" },
      { value: "3.4k", label: "waitlist signups" },
    ],
    mock: "landing",
    c1: "#8AA7FF",
    c2: "#DDE5FF",
  },
  {
    title: "Saltwater",
    cat: "web",
    year: "2025",
    tags: ["Web app", "Marketplace", "Two-sided"],
    body: "A two-sided marketplace for freelance ocean scientists. Yes, that's a real niche. Yes, it's profitable.",
    stats: [
      { value: "14wk", label: "build time" },
      { value: "380+", label: "vetted experts" },
      { value: "$1.2M", label: "gross in year 1" },
    ],
    mock: "app",
    c1: "#E4EAFF",
    c2: "#FFFFFF",
  },
  {
    title: "Lumen & Co.",
    cat: "saas",
    year: "2025",
    tags: ["SaaS", "Content tool", "AI"],
    body: "An AI-assisted writing tool for legal teams. Strict permissions, audit logs, no cloud LLM leaks.",
    stats: [
      { value: "16wk", label: "build time" },
      { value: "28", label: "enterprise clients" },
      { value: "$0", label: "data leaks (obviously)" },
    ],
    mock: "editor",
    c1: "#C7D4FF",
    c2: "#EDF1FF",
  },
  {
    title: "Firefly Labs",
    cat: "web",
    year: "2025",
    tags: ["Web app", "Analytics", "B2B"],
    body: "Real-time analytics for e-commerce. Sub-100ms queries across billions of events. The founder cried a little.",
    stats: [
      { value: "12wk", label: "build time" },
      { value: "<100ms", label: "query latency" },
      { value: "4.2B", label: "events indexed" },
    ],
    mock: "chart",
    c1: "#9DB4FF",
    c2: "#E5EBFF",
  },
  {
    title: "Moonshot",
    cat: "mobile",
    year: "2025",
    tags: ["Mobile", "iOS", "Wellness"],
    body: "A sleep-tracking iOS app for insomniacs. Native Swift, HealthKit-integrated, featured on the App Store.",
    stats: [
      { value: "10wk", label: "build time" },
      { value: "#3", label: "Health & Fitness" },
      { value: "4.9★", label: "App Store" },
    ],
    mock: "mobile",
    c1: "#BFCEFF",
    c2: "#F0F3FF",
    mockStyle: { transform: "rotate(-4deg)" },
  },
  {
    title: "Firefly · rebrand launch",
    cat: "landing",
    year: "2025",
    tags: ["Landing", "Series A", "Rebrand"],
    body: "A brand + launch site to accompany their Series A announcement. Went live 6 hours before the press embargo lifted.",
    stats: [
      { value: "3wk", label: "build time" },
      { value: "180k", label: "launch-day visits" },
      { value: "0", label: "site crashes" },
    ],
    mock: "landing",
    c1: "#D4DEFF",
    c2: "#EEF2FF",
    mockStyle: { transform: "rotate(3deg)" },
  },
];

export default function WorkPage() {
  return (
    <>
      <WorkBrowser entries={ENTRIES}>
        {/* HERO */}
        <section className="page-hero">
          <div className="wrap">
            <Reveal>
              <span className="eyebrow">Selected work</span>
              <h1 style={{ marginTop: "20px" }}>
                Things we shipped.
                <br />
                <span className="hand" style={{ fontSize: "0.55em", display: "inline-block", transform: "rotate(-3deg)" }}>
                  Real ones coming soon.
                </span>
              </h1>
              <p className="page-lede">
                These are placeholders — we&apos;re waiting on client approvals before we splash the real ones. Consider this
                a preview of the range: dashboards, apps, SaaS spines, launch sites.
              </p>
            </Reveal>

            <WorkFilterBar />
          </div>
        </section>
      </WorkBrowser>

      {/* CTA */}
      <section className="section section--blue cta-band-alt">
        <div className="wrap">
          <Reveal className="cta-alt">
            <h2 style={{ color: "#fff" }}>
              Want your name
              <br />
              on this list?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.85)" }}>
              We&apos;re taking 2 more projects for Q3. That&apos;s it.
            </p>
            <Link href="/contact" className="btn btn--big" style={{ background: "#fff", color: "var(--ink)" }}>
              Start a project
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
