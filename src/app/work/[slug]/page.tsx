import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { navigation } from "@/content/navigation";
import {
  generateProjectMetadata,
  generateStructuredDataProject,
} from "@/content/metadata";
import Navigation from "@/components/dom/Navigation";
import ProjectCover from "@/components/dom/ProjectCover";
import { GitHubIcon } from "@/components/dom/SocialIcons";
import type { ProjectGalleryFrame } from "@/types/project";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return { title: "Not Found" };
  }

  return generateProjectMetadata(project);
}

const gallerySizes: Record<ProjectGalleryFrame, string> = {
  phone: "(max-width: 767px) 100vw, (max-width: 1024px) 33vw, 360px",
  photo: "(max-width: 1024px) 100vw, 45vw",
  portrait: "(max-width: 1024px) 100vw, 480px",
  landscape: "(max-width: 1024px) 100vw, 45vw",
};

export default async function CaseStudyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const indexLabel = String(currentIndex + 1).padStart(2, "0");
  const summaryRows = [
    { label: "Problem", body: project.recruiterSummary.problem },
    { label: "Audience", body: project.audience },
    { label: "Solution", body: project.recruiterSummary.solution },
    { label: "Impact", body: project.recruiterSummary.impact },
    { label: "My role", body: project.recruiterSummary.myRole },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredDataProject(project)),
        }}
      />

      <Navigation items={navigation.main} />

      <main className="pt-20 lg:pt-24 min-h-screen bg-hero">
        {/* ─── Utility bar ─────────────────────────────────────────── */}
        <div className="border-b border-border">
          <div className="container-wide">
            <div className="flex items-center justify-between gap-4 py-3 flex-wrap">
              <Link
                href="/work"
                className="flex items-center gap-2 meta text-muted hover:text-accent transition-colors"
                aria-label="Back to all work"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                All work
              </Link>
              <p className="meta" style={{ color: "var(--color-fg-subtle)" }}>
                Case study {indexLabel} / 06 ·{" "}
                {project.category === "primary" ? "Flagship" : "Supporting"}
              </p>
            </div>
          </div>
        </div>

        {/* ─── Hero ────────────────────────────────────────────────── */}
        <header
          className="editorial-section no-rule"
          style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          <div className="container-wide">
            <div className="case-hero-top">
              <div>
                <p className="eyebrow">
                  {project.role} · {project.timeline}
                </p>
                <h1
                  className="display-xl"
                  id="project-title"
                  style={{ lineHeight: 0.86, marginBottom: "1.5rem" }}
                >
                  {project.title}
                </h1>
                <p
                  className="editorial"
                  style={{
                    fontSize: "clamp(1.1rem, 1.8vw, 1.45rem)",
                    color: "var(--color-fg-secondary)",
                    maxWidth: "52ch",
                    marginBottom: "2rem",
                  }}
                >
                  {project.tagline}
                </p>

                <div className="poster-actions" style={{ marginBottom: "0.5rem" }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      Live product
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline muted"
                      aria-label={`${project.title} source code`}
                    >
                      <GitHubIcon size={14} aria-hidden="true" />
                      Source
                    </a>
                  )}
                </div>
              </div>

              <dl className="case-facts">
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{project.timeline}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{project.stack.join(" · ")}</dd>
                </div>
              </dl>
            </div>

            <figure className="case-cover-wide">
              <ProjectCover project={project} variant="hero" priority />
              <figcaption>
                <span className="evidence-label">Concept illustration</span>
                <span>{project.coverArt.caption}</span>
              </figcaption>
            </figure>

            <p className="case-verification">
              <span className="evidence-label">Verification</span>
              <span>
                Reviewed {project.verification.reviewed} ·{" "}
                {project.verification.source}
              </span>
              {project.verification.caveat && (
                <em>{project.verification.caveat}</em>
              )}
            </p>
          </div>
        </header>

        {/* ─── Recruiter summary ───────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="summary-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">01 / Summary</span>
                <h2 id="summary-heading">The short version</h2>
              </div>
              <p className="head-note">
                Problem, audience, outcome, and exactly what I owned.
              </p>
            </div>

            <div className="summary-list">
              {summaryRows.map((row, index) => (
                <div key={row.label} className="summary-row">
                  <div className="summary-label">
                    <span>{`0${index + 1}`}</span>
                    <h3>{row.label}</h3>
                  </div>
                  <p>{row.body}</p>
                </div>
              ))}
            </div>

            <div className="contribution-block">
              <h3 className="case-block-title">What I owned</h3>
              <ul className="contribution-list">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Verified workflow ───────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="workflow-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">02 / Workflow</span>
                <h2 id="workflow-heading">What actually happens</h2>
              </div>
              <p className="head-note">
                Steps traced to the live product or the reviewed source, not an
                aspirational future state.
              </p>
            </div>

            <ol className="workflow-list">
              {project.workflow.map((step, index) => (
                <li key={step.title} className="workflow-step">
                  <span className="workflow-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── Technical deep dive ─────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="technical-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Technical</span>
                <h2 id="technical-heading">Architecture &amp; decisions</h2>
              </div>
              <p className="head-note">
                The shape of the system and the calls that shaped it.
              </p>
            </div>

            <div className="architecture-block">
              <p className="architecture-label">System design</p>
              <p className="architecture-copy">
                {project.technicalDeepDive.architecture}
              </p>
            </div>

            <div className="case-block">
              <h3 className="case-block-title">Key technical decisions</h3>
              <div className="decision-list">
                {project.technicalDeepDive.keyDecisions.map((decision, index) => (
                  <div key={decision.title} className="decision-row">
                    <span className="decision-index">0{index + 1}</span>
                    <h4>{decision.title}</h4>
                    <p>{decision.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="case-block">
              <h3 className="case-block-title">Challenges &amp; solutions</h3>
              <div className="challenge-list">
                {project.technicalDeepDive.challenges.map((challenge, index) => (
                  <div key={challenge.title} className="challenge-row">
                    <span className="decision-index">0{index + 1}</span>
                    <div>
                      <p className="challenge-title">{challenge.title}</p>
                      <p className="challenge-solution">{challenge.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {project.technicalDeepDive.metrics &&
              project.technicalDeepDive.metrics.length > 0 && (
                <div className="case-block">
                  <h3 className="case-block-title">Evidence on record</h3>
                  <div className="metric-grid">
                    {project.technicalDeepDive.metrics.map((metric) => (
                      <div key={metric.label} className="metric-block">
                        <p className="metric-value">{metric.value}</p>
                        <p className="metric-label">{metric.label}</p>
                        <p className="metric-source">Source: {metric.source}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {project.story && (
              <div className="case-block" style={{ borderBottom: 0 }}>
                <h3 className="case-block-title">Engineering narrative</h3>
                <p
                  className="editorial"
                  style={{
                    fontSize: "clamp(1.1rem, 1.7vw, 1.35rem)",
                    lineHeight: 1.75,
                    color: "var(--color-fg-secondary)",
                    maxWidth: "68ch",
                  }}
                >
                  {project.story}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ─── Limitations ─────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="limits-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">04 / Boundaries</span>
                <h2 id="limits-heading">Limits &amp; next step</h2>
              </div>
              <p className="head-note">
                What this build does not claim, and what would make it stronger.
              </p>
            </div>

            <div className="limits-grid">
              <ul className="limits-list">
                {project.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="next-step">
                <p className="architecture-label">Next step</p>
                <p>{project.nextStep}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Authentic gallery ───────────────────────────────────── */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="editorial-section" aria-labelledby="gallery-heading">
            <div className="container-wide">
              <div className="section-head">
                <div>
                  <span className="eyebrow">05 / Field notes</span>
                  <h2 id="gallery-heading">From the build</h2>
                </div>
                <p className="head-note">
                  Authentic product captures and event photography only.
                  Illustrations stay in the header.
                </p>
              </div>

              <div
                className={`gallery-grid${
                  project.galleryColumns === 3 ? " gallery-grid--three" : ""
                }`}
              >
                {project.gallery.map((image) => (
                  <figure key={image.src} className="gallery-figure">
                    <div className={`gallery-frame gallery-frame--${image.frame}`}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes={gallerySizes[image.frame]}
                      />
                    </div>
                    <figcaption>
                      <span className="evidence-label">
                        {image.kind === "screenshot"
                          ? "Product screenshot"
                          : "Photograph"}
                      </span>
                      <span>{image.caption ?? image.alt}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ─── Prev / next ─────────────────────────────────────────── */}
        <nav className="case-nav" aria-label="Case study navigation">
          <div className="container-wide">
            <div className="case-nav-grid">
              <Link href="/work" className="case-nav-home">
                <ArrowLeft size={14} aria-hidden="true" />
                All projects
              </Link>

              {prevProject ? (
                <Link href={`/work/${prevProject.slug}`} className="case-nav-link previous">
                  <span>Previous</span>
                  <strong>{prevProject.title}</strong>
                </Link>
              ) : (
                <span />
              )}

              {nextProject ? (
                <Link href={`/work/${nextProject.slug}`} className="case-nav-link next">
                  <span>Next</span>
                  <strong>{nextProject.title}</strong>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ) : (
                <span />
              )}
            </div>
          </div>
        </nav>
      </main>
    </>
  );
}
