import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Inter } from "next/font/google";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

import "./globals.css";

/**
 * The three Google fonts the original build loaded via <link> tags.
 * They are now self-hosted by `next/font`, which removes the third-party
 * request and the FOUT while rendering the exact same typeface files.
 *
 * Weights requested match the original URL:
 *   Bricolage+Grotesque:opsz,wght@12..96,400;600;700;800
 *   Inter:wght@400;500;600;700
 *   Caveat:wght@600;700
 */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yolosoftwares — You Only Launch Once",
    template: "%s — Yolosoftwares",
  },
  description:
    "Yolosoftwares is a software studio for founders who'd rather ship than stall. Web apps, mobile apps, SaaS, landing pages. You only launch once.",
  icons: {
    icon: "/yolo-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} ${caveat.variable}`}>
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
