"use client";

import { useState, type FormEvent } from "react";

import { Arrow } from "@/components/Icons";

const BUILD_TYPES = [
  { value: "web", label: "Web app" },
  { value: "mobile", label: "Mobile app" },
  { value: "saas", label: "SaaS build" },
  { value: "landing", label: "Landing page" },
  { value: "other", label: "Not sure yet" },
];

const BUDGETS = [
  { value: "6-18", label: "$6k–$18k" },
  { value: "18-42", label: "$18k–$42k" },
  { value: "42-100", label: "$42k–$100k" },
  { value: "100+", label: "$100k+" },
  { value: "unsure", label: "No idea" },
];

/**
 * Contact form.
 *
 * The static build used a `handleSubmit()` helper that swapped the submit
 * button for a green "Sent!" state for four seconds and then reset the form.
 * The same interaction is reproduced here with React state (no backend was
 * wired up in the original either — it just faked the confirmation).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [formKey, setFormKey] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSent(true);
    window.setTimeout(() => {
      form.reset();
      setSent(false);
      setFormKey((key) => key + 1);
    }, 4000);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} key={formKey}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" name="name" placeholder="Ada Lovelace" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="ada@company.com" required />
      </div>
      <div className="field">
        <label htmlFor="company">Company (optional)</label>
        <input type="text" id="company" name="company" placeholder="Where you work" />
      </div>

      <div className="field">
        <label>What do you want to build?</label>
        <div className="pick-grid">
          {BUILD_TYPES.map((item, index) => (
            <label className="pick" key={item.value}>
              <input type="radio" name="type" value={item.value} required={index === 0} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Budget range</label>
        <div className="pick-grid">
          {BUDGETS.map((item) => (
            <label className="pick" key={item.value}>
              <input type="radio" name="budget" value={item.value} />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us the shape of the thing</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A sentence, a paragraph, a rambling essay — whichever. What are you building? Who's it for? What's the deadline?"
        />
      </div>

      <button
        type="submit"
        className="btn btn--primary btn--big"
        style={{
          width: "fit-content",
          ...(sent
            ? { background: "#0F9D58", borderColor: "#0F9D58", color: "#fff" }
            : {}),
        }}
        disabled={sent}
      >
        {sent ? (
          <>Sent! We&apos;ll reply within a day ✓</>
        ) : (
          <>
            Send it
            <Arrow />
          </>
        )}
      </button>

      <p style={{ fontSize: "13px", color: "var(--muted)" }}>No CRM funnel, no drip campaign. A human replies.</p>
    </form>
  );
}
