/**
 * Project type definitions
 */

export interface RecruiterSummary {
  problem: string;
  solution: string;
  impact: string;
  myRole: string;
}

export interface TechnicalDeepDive {
  architecture: string;
  keyDecisions: Array<{ title: string; detail: string }>;
  challenges: Array<{ title: string; solution: string }>;
  metrics?: Array<{ label: string; value: string; source: string }>;
}

/**
 * Original concept artwork supplied for the portfolio.
 *
 * These are illustrations, not product screenshots or technical diagrams.
 * Every render must carry the "Concept illustration" label.
 */
export interface ProjectCoverArt {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

/** Only use authentic photography that genuinely depicts this project. */
export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export type ProjectGalleryKind = "screenshot" | "photo";
export type ProjectGalleryFrame = "phone" | "photo" | "portrait" | "landscape";

export interface ProjectGalleryImage extends ProjectImage {
  kind: ProjectGalleryKind;
  frame: ProjectGalleryFrame;
  width: number;
  height: number;
}

export interface WorkflowStep {
  title: string;
  detail: string;
}

export interface ProjectVerification {
  /** What was actually reviewed and when. */
  reviewed: string;
  /** Repository or live surface used as evidence. */
  source: string;
  /** Anything that could not be independently checked. */
  caveat?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "primary" | "supporting";
  coverArt: ProjectCoverArt;
  gallery?: ProjectGalleryImage[];
  galleryColumns?: 2 | 3;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  status: string;
  timeline: string;
  stack: string[];
  audience: string;
  workflow: WorkflowStep[];
  contribution: string[];
  limitations: string[];
  nextStep: string;
  verification: ProjectVerification;
  recruiterSummary: RecruiterSummary;
  technicalDeepDive: TechnicalDeepDive;
  story?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteNavigation {
  main: NavigationItem[];
  footer: NavigationItem[];
}
