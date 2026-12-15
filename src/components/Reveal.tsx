"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealTag = "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4" | "a" | "section" | "li" | "details" | "article";

type RevealProps = {
  children: ReactNode;
  /** Element to render. The original markup used div / span / p / h1-h4 / a. */
  as?: RevealTag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  href?: string;
  /** Used by the FAQ accordion (<details open>). */
  open?: boolean;
  /** Extra `data-*` attributes (e.g. `data-cat` on the portfolio entries). */
  data?: Record<string, string>;
};

/**
 * Drop-in replacement for the old `.reveal` / `.reveal.in` scroll animation.
 *
 * The vanilla build (`legacy/assets/site.js`) did three things:
 *   1. immediately revealed anything already inside the viewport,
 *   2. revealed the rest as it scrolled into view (IntersectionObserver,
 *      threshold 0.08, rootMargin "0px 0px -40px 0px"), then stopped watching,
 *   3. after 2s force-revealed everything still hidden, as a safety net.
 *
 * All three behaviours are reproduced here, using Motion's `useInView` for the
 * scroll trigger while keeping the original CSS transition (opacity + 24px
 * translateY, .7s cubic-bezier(.2,.7,.2,1)) untouched.
 */
export function Reveal({ children, as = "div", className = "", style, id, href, open, data }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, {
    amount: 0.08,
    margin: "0px 0px -40px 0px",
    once: true,
  });
  const [forced, setForced] = useState(false);

  // Safety net, mirroring `setTimeout(... 2000)` in the original site.js.
  useEffect(() => {
    const timer = window.setTimeout(() => setForced(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const Tag = as as "div";
  const classes = ["reveal", className, inView || forced ? "in" : ""].filter(Boolean).join(" ");

  // Only forward the optional attributes that apply to the rendered tag.
  const extras: Record<string, unknown> = {};
  if (href !== undefined) extras.href = href;
  if (open !== undefined) extras.open = open;
  if (data !== undefined) Object.assign(extras, data);

  return (
    <Tag ref={ref as never} id={id} className={classes} style={style} {...extras}>
      {children}
    </Tag>
  );
}
