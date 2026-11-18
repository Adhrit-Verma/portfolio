import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Nav from "@/components/Nav";
import { Footer } from "@/components/chapters";
import { identity } from "@/lib/resume";
import "./globals.css";

// Pairing rationale lives in design-system.md §2.
// A precise grotesque for headings — real character in the digits and the `g`,
// and it holds at 12rem and at 1rem.
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

// Everything a draughtsman would hand-letter: dimensions, callouts, title blocks.
const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const TITLE = `${identity.name} — ${identity.role}`;
const DESCRIPTION =
  "Backend engineer, 3 years as the only in-house developer: REST APIs, PostgreSQL schemas, RBAC, CI/CD and VPS delivery — plus LLM systems that run unattended. Aviatrack, TableFox, Jimmy, Contrast, ClauseGuard, LookOut.";

export const metadata: Metadata = {
  // Netlify sets URL at build time; OG images need it to resolve absolutely.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: `${identity.tagline}. Seven systems owned end to end.`,
    type: "profile",
    images: ["/og/home.jpg"],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${jbmono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <a
          href="#main"
          className="anno sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-4 focus:py-3 focus:text-ground"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
