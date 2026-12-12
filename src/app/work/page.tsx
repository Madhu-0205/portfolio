import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { navigation } from "@/content/navigation";
import Navigation from "@/components/dom/Navigation";
import ProjectCover from "@/components/dom/ProjectCover";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Six products with full case studies: CampusConnectCo, Railway AI (SIH 2025 Runner-Up), StyleSaathi, RUCHI, JobNest, and MADHU//OS.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work — Madhu Valurouthu",
    description:
      "Six products with full case studies, recruiter summaries, and technical deep dives.",
    type: "website",
  },
};

export default function WorkIndexPage() {
  const primaryProjects = projects.filter((project) => project.category === "primary");
  const supportingProjects = projects.filter(
    (project) => project.category === "supporting",
  );

  return (
    <>
      <Navigation items={navigation.main} />

      <main className="pt-20 lg:pt-24 min-h-screen bg-hero">
        <div className="container-wide">
          {/* ─── Logbook header ─────────────────────────────────────── */}
          <header className="editorial-section no-rule" style={{ paddingTop: "clamp(2rem, 5vw, 4rem)" }}>
            <div className="poster-masthead" style={{ marginBottom: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              <span>Engineering logbook</span>
              <span>06 entries · 04 flagship · 02 supporting</span>
              <span>2022 — 2026</span>
            </div>

            <div className="work-header-grid">
              <div>
                <p className="eyebrow">Selected work</p>
                <h1 className="display-xl" style={{ marginBottom: "1rem" }}>
                  Work
                </h1>
                <p className="editorial" style={{ fontSize: "1.15rem", color: "var(--color-fg-secondary)", maxWidth: "46ch" }}>
                  Products, prototypes, and one national-hackathon runner-up.
                  Each entry documents the problem, the architecture, and the
                  trade-offs that shipped.
                </p>
              </div>
              <div style={{ justifySelf: "end", maxWidth: "24rem" }}>
                <p className="meta" style={{ color: "var(--color-fg-muted)", lineHeight: 1.8 }}>
                  Concept illustrations are labelled. Metrics trace back to a
                  deployment, a reviewed source, or an official result, and
                  product screenshots appear only where an authentic capture
                  exists.
                </p>
              </div>
            </div>
          </header>

          {/* ─── Flagship ───────────────────────────────────────────── */}
          <section className="editorial-section" aria-labelledby="primary-heading">
            <div className="section-head">
              <div>
                <span className="eyebrow">01 / Flagship</span>
                <h2 id="primary-heading">Primary products</h2>
              </div>
              <p className="head-note">
                Complete builds with recruiter summaries and technical deep dives.
              </p>
            </div>

            <div className="works-grid">
              {primaryProjects.map((project, index) => (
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
                    <p
                      className="meta"
                      style={{ marginTop: "0.8rem", color: "var(--color-fg-subtle)" }}
                    >
                      {project.role} · {project.timeline}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* ─── Supporting ─────────────────────────────────────────── */}
          <section className="editorial-section" aria-labelledby="supporting-heading">
            <div className="section-head">
              <div>
                <span className="eyebrow">02 / Supporting</span>
                <h2 id="supporting-heading">Earlier experiments</h2>
              </div>
              <p className="head-note">
                The product lessons that led to CampusConnectCo and the site itself.
              </p>
            </div>

            <div className="works-grid">
              {supportingProjects.map((project, index) => (
                <article key={project.slug} className="work-item span-6">
                  <Link
                    href={`/work/${project.slug}`}
                    style={{ display: "block" }}
                  >
                    <ProjectCover project={project} />
                    <div className="work-meta">
                      <h3>{project.title}</h3>
                      <span className="index">
                        {String(index + 5).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="work-tagline">{project.tagline}</p>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* ─── CTA ────────────────────────────────────────────────── */}
          <section
            className="editorial-section"
            aria-labelledby="work-contact-heading"
            style={{ paddingBottom: "clamp(5rem, 9vw, 9rem)" }}
          >
            <div className="section-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <span className="eyebrow">Next</span>
                <h2 id="work-contact-heading" style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}>
                  Want the decisions
                  <br />
                  behind the demos?
                </h2>
              </div>
              <Link href="/contact" className="link-underline head-link">
                Start a conversation
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="poster-actions" style={{ marginTop: "2rem" }}>
              <a href={`mailto:${profile.email}`} className="link-underline muted">
                <Mail size={13} aria-hidden="true" />
                {profile.email}
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline muted">
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
