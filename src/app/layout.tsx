import type { Metadata, Viewport } from "next";
import { Anton, Fraunces, Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { siteMetadata } from "@/content/metadata";
import "./globals.css";

/* ─── Typography — Self-hosted via next/font/google with display: swap ────── */

/*
  Anton carries the monumental poster lettering: its heavy, tightly packed
  capitals match the mass of the reference composition far better than
  Bebas Neue (too light at 300px), Oswald (too neutral) or Barlow Condensed
  (too narrow). Fraunces italic supplies the delicate editorial counterpoint.
*/
const anton = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const geist = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Viewport ────────────────────────────────────────────────────────────── */
export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/* ─── Metadata ────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: `${profile.name} — Software Engineer · Backend Developer · AI Product Builder`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Madhu Valurouthu",
    "Software Engineer",
    "Backend Developer",
    "AI Product Builder",
    "Full Stack Engineer",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "Next.js",
    "React",
    "System Architecture",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  publisher: profile.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${profile.name} — Software Engineer · Backend Developer · AI Product Builder`,
    description: `I build AI-powered products and backend systems that solve real problems. Explore the engineering logbook: CampusConnectCo, Railway AI (SIH 2025), StyleSaathi, RUCHI.`,
    url: siteMetadata.url,
    siteName: `${profile.name} — Portfolio`,
    locale: "en_US",
    type: "profile",
    firstName: "Madhu",
    lastName: "Valurouthu",
    username: "Madhu-0205",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Software Engineer · Backend Developer · AI Product Builder`,
    description:
      "I build AI-powered products and backend systems that solve real problems.",
    creator: siteMetadata.twitterHandle,
  },
};

/* ─── Root Layout ─────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      jobTitle: ["Software Engineer", "Backend Developer", "AI Product Builder"],
      description: profile.summary,
      url: siteMetadata.url,
      sameAs: [profile.github, profile.linkedin, profile.twitter],
      email: `mailto:${profile.email}`,
      knowsAbout: [
        "Backend Engineering",
        "AI Product Development",
        "System Architecture",
        "PostgreSQL",
        "TypeScript",
        "Python",
        "React",
        "Next.js",
        "WebGL",
        "Three.js",
        "FastAPI",
        "Google OR-Tools",
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} — Portfolio`,
    url: siteMetadata.url,
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        {/* next/image priority already emits a correctly sized preload. A raw
            PNG <link rel=preload> here forced a 1.8 MB download on every route
            and defeated the optimiser, so it was removed. */}

        {/* Structured Data — Person (NO academic fields) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* Structured Data — WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="bg-primary text-primary antialiased">{children}</body>
    </html>
  );
}
