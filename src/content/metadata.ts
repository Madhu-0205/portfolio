/**
 * SEO and Open Graph metadata defaults
 */

import { profile } from "./profile";
import { projects } from "./projects";

/**
 * Resolve the canonical site URL without hardcoding a domain we don't own.
 * Priority: explicit env → Vercel deployment URL → localhost fallback.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const siteMetadata = {
  name: profile.name,
  title: profile.title,
  description: profile.summary,
  url: siteUrl,
  ogImage: "/opengraph-image",
  twitterHandle: "@madhuvalurouthu",
  githubUrl: profile.github,
  linkedinUrl: profile.linkedin,
  email: profile.email,
} as const;

export function generateProjectMetadata(project: typeof projects[0]) {
  // Project covers are labelled concept illustrations, so shared links use the
  // generated site card rather than presenting artwork as a product capture.
  const ogImage = siteMetadata.ogImage;

  return {
    title: project.title,
    description: project.recruiterSummary.solution,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${profile.name}`,
      description: project.recruiterSummary.solution,
      url: `${siteMetadata.url}/work/${project.slug}`,
      siteName: `${profile.name} — Portfolio`,
      type: "article" as const,
      images: [
        {
          url: ogImage,
          alt: `${project.title} — ${profile.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${project.title} — ${profile.name}`,
      description: project.recruiterSummary.solution,
      images: [ogImage],
    },
    other: {
      "article:author": profile.name,
      "article:publishedTime": project.timeline.split("–")[0].trim(),
      "article:section": "Work",
      "article:tag": project.stack.join(", "),
    },
  };
}

export function generateStructuredDataPerson() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title.split(" · "),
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
      ],
    },
  };
}

export function generateStructuredDataProject(project: typeof projects[0]) {
  const canonicalUrl = project.liveUrl || project.githubUrl;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.tagline,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    applicationCategory: "SoftwareApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: profile.name,
      url: siteMetadata.url,
    },
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    programmingLanguage: project.stack.join(", "),
  };
}

export function generateStructuredDataWebSite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} — Portfolio`,
    url: siteMetadata.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteMetadata.url}/work?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}