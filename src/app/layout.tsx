import type { Metadata } from "next";
import { Hind_Siliguri, Playfair_Display, Space_Grotesk } from "next/font/google";
// import "./globals.css";
import { SITE_INFO } from "../lib/data";

import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

// ─── Fonts ────────────────────────────────────────────────────
const hindSiliguri = Hind_Siliguri({
  subsets:  ["bengali", "latin"],
  weight:   ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display:  "swap",
});

const playfair = Playfair_Display({
  subsets:  ["latin"],
  weight:   ["700", "900"],
  variable: "--font-playfair",
  display:  "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets:  ["latin"],
  weight:   ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display:  "swap",
});

// ─── Metadata ─────────────────────────────────────────────────
export const metadata: Metadata = {
  title:       SITE_INFO.name,
  description: SITE_INFO.tagline,
  keywords: [
    "ফিজিক্স", "physics", "HSC physics", "admission physics",
    "পাবনা", "Pabna", "মাসুদ ফিজিক্স", "online class",
  ],
  openGraph: {
    title:       SITE_INFO.name,
    description: SITE_INFO.tagline,
    type:        "website",
    locale:      "bn_BD",
  },
};

// ─── Root Layout ──────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // `suppressHydrationWarning` prevents mismatch warning caused by
    // ThemeProvider injecting the class on the client before hydration
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${playfair.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-bangla antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
