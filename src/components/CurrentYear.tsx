"use client";

import { useEffect, useState } from "react";

/**
 * Footer copyright year.
 *
 * The static build filled this in at runtime (`new Date().getFullYear()` in
 * `legacy/assets/site.js`); this keeps the same runtime behaviour inside a
 * statically prerendered page.
 */
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? ""}</>;
}
