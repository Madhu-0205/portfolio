/**
 * Authoritative profile data — Single Source of Truth
 * NO academic fields (degree, college, CGPA, graduation year, student status)
 */
export const profile = {
  name: "Madhu Valurouthu",
  title: "Software Engineer · Backend Developer · AI Product Builder",
  email: "madhuvalurouthu52@gmail.com",
  location: "India",
  github: "https://github.com/Madhu-0205",
  linkedin: "https://linkedin.com/in/madhuvalurouthu",
  twitter: "https://x.com/madhuvalurouthu",
  summary: "I build AI-powered products and backend systems that solve real problems at scale. From railway traffic optimization at SIH 2025 to consumer apps in production, I focus on clean architecture, measurable impact, and shipping.",
  pronouns: "He/Him",
  availability: "Open to senior backend/AI roles",
} as const;

export type Profile = typeof profile;