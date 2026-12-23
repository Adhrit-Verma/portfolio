import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter_Tight } from "next/font/google";
import City from "@/components/City";
import Nav from "@/components/Nav";
import { Footer } from "@/components/chapters";
import { identity } from "@/lib/resume";
import "./globals.css";

// Titles only: wide, heavy, and legible when it is cut into slices.
const display = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const text = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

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
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="btn btn-lit sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <City />
        <Nav />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
