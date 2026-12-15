import { Star } from "@/components/Icons";

/**
 * One copy of the phrase.
 *
 * The text runs keep their original leading/trailing spaces on purpose: the
 * track is an inline-flex box, so each run and each star becomes a flex item
 * separated by the 48px gap defined in `globals.css`.
 */
function MarqueeSpan() {
  return (
    <span>
      {"YOU ONLY LAUNCH ONCE "}
      <Star />
      {" SHIP IT LOUD "}
      <Star />
      {" YOU ONLY LAUNCH ONCE "}
      <Star />
      {" BUILT TO GO LIVE "}
      <Star />
      {"\u00a0"}
    </span>
  );
}

/**
 * Infinite scrolling brand strip.
 *
 * The track holds two identical copies of the phrase; the CSS animation
 * translates it by -50%, which loops seamlessly. Identical to the original
 * markup (two `.marquee-track > span` children).
 */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeSpan />
        <MarqueeSpan />
      </div>
    </div>
  );
}
