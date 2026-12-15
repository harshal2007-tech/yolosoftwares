import type { SVGProps } from "react";

/**
 * The right-arrow glyph used on every `.btn` in the original markup.
 * Kept byte-identical (same viewBox + path) so the icon renders exactly the
 * same as the static build.
 */
export function Arrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

/** Four-point sparkle used inside the marquee. */
export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg className="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 2 L14 9 L21 10 L15.5 14.5 L17 21 L12 17.5 L7 21 L8.5 14.5 L3 10 L10 9 Z" />
    </svg>
  );
}
