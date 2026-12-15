import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Say hi. Email us. Start a project. We reply to everything.",
};

const NEXT_STEPS = [
  {
    num: "01",
    title: "You send it",
    body: "Form goes directly to our shared inbox. Not a CRM, not a Zapier chain — an inbox with actual humans.",
  },
  {
    num: "02",
    title: "We reply",
    body: 'Within one working day. Either "yes let\'s talk" with 2–3 quick questions, or "here\'s why we\'re not the right fit + who might be".',
  },
  {
    num: "03",
    title: "45-min call",
    body: 'A real conversation. No pitch deck, no "discovery framework". We ask about the thing, you ask about us.',
  },
  {
    num: "04",
    title: "Proposal",
    body: "Within 3 days: scope, timeline, price, team. One page. No jargon. If it's a yes, we shake hands and start.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* CONTACT HERO */}
      <section className="contact-hero">
        <div className="wrap">
          <Reveal style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Say hi
            </span>
            <h1 style={{ marginTop: "20px" }}>
              Let&apos;s <span className="swash">launch</span>
              <br />
              something loud.
            </h1>
            <p className="page-lede" style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}>
              Drop us a note. We read every one. We reply to every one. Usually within a day, sometimes within an hour if
              the coffee is good.
            </p>
          </Reveal>

          <Reveal className="email-hero">
            <a href="mailto:hello@yolosoftwares.com" className="email-big">
              <span className="hand">write to us at</span>
              <b>hello@yolosoftwares.com</b>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </Reveal>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="contact-grid">
            {/* Form */}
            <Reveal>
              <span className="eyebrow">Or use the form</span>
              <h2 style={{ marginTop: "16px", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
                Tell us about
                <br />
                your thing.
              </h2>
              <p style={{ color: "var(--muted)", marginTop: "16px", maxWidth: "40ch" }}>
                The more you tell us up front, the better our first reply. Don&apos;t overthink it — even one sentence is
                a fine start.
              </p>

              <ContactForm />
            </Reveal>

            {/* Sidebar */}
            <div className="contact-side">
              <Reveal className="card side-card">
                <div className="side-icon">✉</div>
                <h4>Email us directly</h4>
                <p>The fastest way. We reply within a day, usually faster.</p>
                <a href="mailto:hello@yolosoftwares.com" className="side-link">
                  hello@yolosoftwares.com →
                </a>
              </Reveal>

              <Reveal className="card side-card">
                <div className="side-icon">◐</div>
                <h4>Studio hours</h4>
                <p>Mon–Fri · 9:00 to 18:00 across Bangalore &amp; Berlin.</p>
                <span className="side-sub">Weekends we&apos;re mostly offline. That&apos;s on purpose.</span>
              </Reveal>

              <Reveal className="card side-card">
                <div className="side-icon">✦</div>
                <h4>Where we are</h4>
                <p>Two bases, plus wherever we can find good coffee.</p>
                <div className="locations">
                  <div>
                    <b>Bangalore</b>
                    <span>Indiranagar, IN</span>
                  </div>
                  <div>
                    <b>Berlin</b>
                    <span>Kreuzberg, DE</span>
                  </div>
                </div>
              </Reveal>

              <Reveal className="card card--blue side-card">
                <div className="side-icon" style={{ background: "rgba(255,255,255,0.2)" }}>
                  ⚡
                </div>
                <h4 style={{ color: "#fff" }}>Booking Q3 · 2 slots left</h4>
                <p style={{ color: "rgba(255,255,255,0.85)" }}>
                  We take a max of 4 projects at a time. Get in touch before Q4.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="section section--off">
        <div className="wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">What happens next</span>
              <h2 style={{ marginTop: "16px" }}>Zero mystery.</h2>
            </Reveal>
            <Reveal as="p" className="lede">
              After you hit send, here&apos;s exactly what happens. No black box, no &quot;our team will be in touch
              shortly&quot;.
            </Reveal>
          </div>

          <div className="next-steps">
            {NEXT_STEPS.map((step) => (
              <Reveal className="next-step" key={step.num}>
                <div className="bignum">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="section section--blue final-band">
        <div className="wrap">
          <Reveal style={{ textAlign: "center" }}>
            <div
              className="hand"
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                transform: "rotate(-3deg)",
                display: "inline-block",
              }}
            >
              seriously though —
            </div>
            <h2 style={{ color: "#fff", marginTop: "12px" }}>You only launch once.</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", marginTop: "20px", fontSize: "18px" }}>
              Might as well launch it right.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
