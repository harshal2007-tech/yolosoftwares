import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { LOGO_SRC } from "@/lib/site";

import "./about.css";

export const metadata: Metadata = {
  title: "About",
  description: "A tiny, loud software studio for founders who'd rather ship than stall.",
};

const BELIEFS = [
  {
    num: "01",
    title: "Ship > perfect.",
    body: "Perfect is a story you tell yourself to avoid shipping. We ship early, ship often, and fix things live. Users teach you more than mockups ever will.",
  },
  {
    num: "02",
    title: "Stay small on purpose.",
    body: "Six people, three timezones, one Slack. We're not trying to be an agency-agency. Growing the team means slower ships and worse code — no thanks.",
  },
  {
    num: "03",
    title: "Charge for value, not hours.",
    body: "Timesheets are a scam. We quote fixed scopes with weekly invoicing, and if we finish early, you don't pay for imaginary time.",
  },
  {
    num: "04",
    title: "Say no a lot.",
    body: "Roughly 8 out of 10 project inquiries get politely turned down. Not because we're precious — because the ones we do take, we take seriously.",
  },
  {
    num: "05",
    title: "Boring tech, sharp product.",
    body: "We use Postgres, Node, React, and Stripe. Not because they're trendy — because they're boring, battle-tested, and let us focus on the product.",
  },
  {
    num: "06",
    title: "Fun is a feature.",
    body: "If a project isn't fun to build, we quote higher or turn it down. Life is short. You only launch once.",
  },
];

const BIG_STATS = [
  { value: "2021", label: "Studio founded" },
  { value: "40+", label: "Products shipped" },
  { value: "6", label: "Humans on the team" },
  { value: "12", label: "Countries served" },
  { value: "4.9★", label: "Client satisfaction" },
];

const TEAM = [
  {
    initials: "AN",
    avatar: "linear-gradient(135deg,#DCE5FF,#B9CBFF)",
    name: "Arjun Nair",
    role: "Co-founder · Engineering",
    body: "Full-stack. Ex-Stripe. Answers Slack messages faster than is medically advisable.",
    tags: ["TypeScript", "Postgres", "Infra"],
  },
  {
    initials: "MK",
    avatar: "linear-gradient(135deg,#B9CBFF,#8AA7FF)",
    name: "Maya Köhler",
    role: "Co-founder · Design",
    body: "Product design. Ex-Figma. Draws in her sleep. Refuses to use Sans-Serif for headings.",
    tags: ["Product", "UI", "Motion"],
  },
  {
    initials: "RS",
    avatar: "linear-gradient(135deg,#8AA7FF,#5678EE)",
    name: "Riya Shah",
    role: "Lead Engineer · Mobile",
    body: "iOS & React Native. Ships apps that get featured. Owns 14 mechanical keyboards.",
    tags: ["Swift", "React Native", "Kotlin"],
  },
  {
    initials: "DH",
    avatar: "linear-gradient(135deg,#C7D4FF,#7A96FF)",
    name: "Diego Herrera",
    role: "Lead Engineer · Backend",
    body: "APIs, infra, distributed systems. Calm in outages. Actively terrible at frontend.",
    tags: ["Go", "Postgres", "K8s"],
  },
  {
    initials: "JC",
    avatar: "linear-gradient(135deg,#E4EAFF,#B0C1FF)",
    name: "Jules Chen",
    role: "Design · Brand",
    body: "Brand identity + landing pages. Types slowly, thinks fast. Owns the studio kettle.",
    tags: ["Brand", "Web", "Copy"],
  },
  {
    initials: "OP",
    avatar: "linear-gradient(135deg,#9DB4FF,#4F6ED8)",
    name: "Ola Petrov",
    role: "Ops · Everything else",
    body: "Contracts, invoices, sanity. The reason anything at Yolo runs on time.",
    tags: ["Ops", "PM", "Legal"],
  },
];

const TIMELINE = [
  {
    year: "2021",
    title: "Two engineers, one Notion doc.",
    body: "Arjun and Maya quit their day jobs, moved into a shared flat in Berlin, and started taking small projects. First one paid $2,400. It was terrifying.",
  },
  {
    year: "2022",
    title: 'First "real" clients.',
    body: "Word of mouth started working. We hired Riya. We stopped taking every project that walked in the door. Revenue tripled.",
  },
  {
    year: "2023",
    title: "The waitlist thing.",
    body: "Demand outpaced supply. We opened a 3-month waitlist and, weirdly, more people signed up. We got very selective and very expensive.",
  },
  {
    year: "2024",
    title: "Team of six.",
    body: "Grew slowly and carefully. Added Diego, Jules, Ola. Opened a second base in Bangalore. Started saying no to 80% of inbound.",
  },
  {
    year: "2026",
    title: "Still here. Still shipping.",
    body: "40+ products live. Zero missed launches. Occasionally we launch two things in the same week and celebrate loudly.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero about-hero">
        <div className="wrap">
          <div className="about-hero-grid">
            <Reveal>
              <span className="eyebrow">About us</span>
              <h1 style={{ marginTop: "20px" }}>
                A tiny, loud
                <br />
                software studio.
              </h1>
              <p className="page-lede">
                We started Yolosoftwares in 2021 because we were tired of watching great ideas die in six-month roadmaps
                and slide decks. So we made a studio that ships. Loudly. On time. Occasionally with confetti.
              </p>
              <div style={{ marginTop: "32px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn--primary">
                  Work with us
                  <Arrow />
                </Link>
                <Link href="/work" className="btn btn--ghost">
                  See our work
                </Link>
              </div>
            </Reveal>
            <Reveal className="about-hero-visual">
              {/* Intrinsic size of assets/yolo-logo.png (1024x768). `height:auto`
                  mirrors the original <img>, which had no width/height attributes
                  and therefore kept its natural aspect ratio. */}
              <Image
                src={LOGO_SRC}
                alt="Yolosoftwares"
                width={1024}
                height={768}
                style={{ height: "auto" }}
                unoptimized
                preload
              />
              <span className="hand about-hand">
                you only
                <br />
                launch once.
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VALUES / MANIFESTO */}
      <section className="section section--off">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What we believe</span>
              <h2 style={{ marginTop: "16px" }}>
                A short
                <br />
                <span className="swash">manifesto</span>.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              Not values on a wall. Actual operating principles we get grumpy about defending.
            </Reveal>
          </div>

          <div className="manifesto">
            {BELIEFS.map((belief) => (
              <Reveal className="belief" key={belief.num}>
                <div className="belief-num">{belief.num}</div>
                <h3>{belief.title}</h3>
                <p>{belief.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section section--blue">
        <div className="wrap">
          <div className="big-stats">
            {BIG_STATS.map((stat) => (
              <Reveal key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">Humans on the team</span>
              <h2 style={{ marginTop: "16px" }}>
                Six people.
                <br />
                Zero middlemen.
              </h2>
            </Reveal>
            <Reveal as="p" className="lede">
              You&apos;ll actually talk to the people building your thing. No account managers, no proxies, no
              telephone-game briefings.
            </Reveal>
          </div>

          <div className="grid-3 team-grid">
            {TEAM.map((member) => (
              <Reveal className="card team-card" key={member.name}>
                <div className="team-avatar" style={{ background: member.avatar }}>
                  <span>{member.initials}</span>
                </div>
                <h4>{member.name}</h4>
                <span className="team-role">{member.role}</span>
                <p>{member.body}</p>
                <div className="team-tags">
                  {member.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section section--off">
        <div className="wrap">
          <div className="story">
            <Reveal>
              <span className="eyebrow">The story</span>
              <h2 style={{ marginTop: "16px" }}>How we got here.</h2>
            </Reveal>
            <div className="timeline">
              {TIMELINE.map((item) => (
                <Reveal className="timeline-item" key={item.year}>
                  <b>{item.year}</b>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-band-alt">
        <div className="wrap">
          <Reveal className="cta-alt">
            <h2>
              Want to be
              <br />
              the next chapter?
            </h2>
            <p>Email us. We reply to everything.</p>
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
