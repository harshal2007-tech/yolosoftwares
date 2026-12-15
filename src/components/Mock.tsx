import type { CSSProperties } from "react";

export type MockKind = "dash" | "mobile" | "landing" | "app" | "editor" | "chart";

/**
 * Pure-CSS product mockups used as placeholders for the portfolio thumbnails.
 * They are drawn entirely with gradients / pseudo-elements in `globals.css`
 * and `home.css`, so they need nothing but the class names.
 */
export function Mock({ kind, style }: { kind: MockKind; style?: CSSProperties }) {
  return <div className={`mock mock-${kind}`} style={style} />;
}
