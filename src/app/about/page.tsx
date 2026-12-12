import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { navigation } from "@/content/navigation";
import Navigation from "@/components/dom/Navigation";
import ProjectCover from "@/components/dom/ProjectCover";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/dom/SocialIcons";

interface Skill {
  name: string;
  category: string;
  description: string;
}

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export const metadata: Metadata = {
  title: "About",
  description:
    "Software Engineer · Backend Developer · AI Product Builder. Building AI-powered products and backend systems that solve real problems at scale.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Madhu Valurouthu",
    description:
      "Software Engineer · Backend Developer · AI Product Builder. Building AI-powered products and backend systems that solve real problems at scale.",
    type: "website",
  },
};

const skills: Skill[] = [
  {
    name: "Backend engineering",
    category: "Core",
    description:
      "Distributed systems, API design, database architecture, and the unglamorous work of making services predictable.",
  },
  {
    name: "AI/ML products",
    category: "Core",
    description:
      "Constraint solvers, retrieval pipelines, model serving, and AI-native applications with a human decision point.",
  },
  {
    name: "Cloud & infrastructure",
    category: "Core",
    description:
      "AWS / GCP, containers, CI/CD, and observability — enough platform work to keep delivery honest.",
  },
  {
    name: "Database systems",
    category: "Core",
    description:
      "PostgreSQL, Redis, geospatial indexes, vector indexes, query plans, and data models that survive real usage.",
  },
  {
    name: "TypeScript / React",
    category: "Full stack",
    description:
      "Next.js, modern React patterns, type-safe interfaces, and design systems that stay coherent.",
  },
  {
    name: "Python ecosystem",
    category: "Full stack",
    description:
      "FastAPI, Django, OR-Tools, the scientific stack, and async patterns where they actually help.",
  },
];

const timeline: TimelineEntry[] = [
  {
    year: "2022 — 2023",
    title: "Full-stack developer",
    description:
      "End-to-end product development — from concept to deployment. Learned to own features completely and ship iteratively.",
  },
  {
    year: "2023 — 2024",
    title: "Backend engineer",
    description:
      "Scaling high-throughput APIs, designing data architectures, and optimising database performance for products serving thousands of users.",
  },
  {
    year: "2024 — Present",
    title: "AI product builder",
    description:
      "Building production AI systems — retrieval pipelines, agent frameworks, and LLM-native applications. Shipping consumer and developer tools with real users.",
  },
  {
    year: "2025",
    title: "SIH 2025 Grand Finale — Runner-Up",
    description:
      "Railway AI: an advisory decision-support prototype for simulated rail conflicts, using conflict detection, CP-SAT scheduling, and recommendations measured in a cloned simulation. Team project, SIH 2025 Grand Finale Runner-Up.",
  },
];

const products = projects.filter((project) => project.category === "primary");

export default function AboutPage() {
  return (
    <>
      <Navigation items={navigation.main} />

      <main className="pt-20 lg:pt-24 min-h-screen bg-hero">
        {/* ─── Hero ────────────────────────────────────────────────── */}
        <section className="editorial-section no-rule" style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)" }}>
          <div className="container-wide">
            <div className="about-hero-grid">
              <div>
                <p className="eyebrow">About · Madhu Valurouthu</p>
                <h1
                  className="display-xl"
                  style={{ lineHeight: 0.86, marginBottom: "1.5rem" }}
                >
                  Engineer first.
                  <br />
                  Product always.
                </h1>
                <p
                  className="editorial"
                  style={{
                    fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                    color: "var(--color-fg-secondary)",
                    maxWidth: "40ch",
                    marginBottom: "1.75rem",
                  }}
                >
                  I build AI-powered products and backend systems that solve real
                  problems at scale.
                </p>
                <div style={{ maxWidth: "58ch" }}>
                  <p className="body" style={{ marginBottom: "1rem" }}>
                    My work spans railway traffic optimisation (SIH 2025 Grand
                    Finale Runner-Up), consumer mobile apps in production, and
                    developer tools that make engineering visible.
                  </p>
                  <p className="body" style={{ marginBottom: "1rem" }}>
                    I believe in clean architecture, measurable impact, and
                    shipping. No academic credentials here — just products in
                    production and the technical decisions behind them.
                  </p>
                  <p className="body">
                    Currently open to senior backend and AI product roles where I
                    can own complex problems end to end.
                  </p>
                </div>
                <div className="poster-actions" style={{ marginTop: "2rem" }}>
                  <a href={`mailto:${profile.email}`} className="link-underline">
                    <Mail size={13} aria-hidden="true" />
                    Say hello
                  </a>
                  <Link href="/work" className="link-underline muted">
                    View the work
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <figure className="about-portrait">
                <div className="frame">
                  <Image
                    src="/assets/edited/about-portrait.png"
                    alt="Madhu Valurouthu seated in a studio portrait"
                    width={1086}
                    height={1448}
                    priority
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <figcaption>
                  Madhu Valurouthu · Software engineer · India
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ─── Logbook ─────────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="timeline-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Journey</span>
                <h2 id="timeline-heading">Engineering logbook</h2>
              </div>
              <p className="head-note">
                The path from first commit to shipping AI products in production.
              </p>
            </div>

            <div className="timeline-list">
              {timeline.map((entry, index) => (
                <div key={entry.year} className="timeline-row">
                  <span className="timeline-year">{entry.year}</span>
                  <div>
                    <h3>{entry.title}</h3>
                    <p>{entry.description}</p>
                  </div>
                  <span className="timeline-index">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Expertise ───────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="skills-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Expertise</span>
                <h2 id="skills-heading">Technical depth</h2>
              </div>
              <p className="head-note">
                Competencies built by shipping products, not by collecting
                tutorials.
              </p>
            </div>

            <div className="expertise-grid two-up">
              {skills.map((skill, index) => (
                <div key={skill.name} className="expertise-col">
                  <span className="num">
                    {String(index + 1).padStart(2, "0")} · {skill.category}
                  </span>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Products ────────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="products-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Products</span>
                <h2 id="products-heading">Flagship builds</h2>
              </div>
              <Link href="/work" className="link-underline head-link">
                All case studies
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="works-grid">
              {products.map((project, index) => (
                <article key={project.slug} className="work-item span-6">
                  <Link
                    href={`/work/${project.slug}`}
                    style={{ display: "block" }}
                  >
                    <ProjectCover project={project} />
                    <div className="work-meta">
                      <h3>{project.title}</h3>
                      <span className="index">0{index + 1}</span>
                    </div>
                    <p className="work-tagline">{project.tagline}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Closing ─────────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="contact-heading">
          <div className="container-wide">
            <div className="section-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <span className="eyebrow">Contact</span>
                <h2 id="contact-heading" style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}>
                  Let&apos;s build
                  <br />
                  something hard.
                </h2>
              </div>
              <a href={`mailto:${profile.email}`} className="link-underline head-link">
                <Mail size={13} aria-hidden="true" />
                {profile.email}
              </a>
            </div>

            <div
              className="poster-actions"
              style={{ marginTop: "2rem", color: "var(--color-fg-muted)" }}
            >
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline muted">
                <GitHubIcon size={14} aria-hidden="true" />
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline muted">
                <LinkedInIcon size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="link-underline muted">
                <XIcon size={14} aria-hidden="true" />
                X
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
