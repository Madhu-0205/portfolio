import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { navigation } from "@/content/navigation";
import Navigation from "@/components/dom/Navigation";
import ProjectCover from "@/components/dom/ProjectCover";
import type { Project } from "@/types/project";

const primaryProjects = projects.filter((project) => project.category === "primary");
const railway = projects.find((project) => project.slug === "railway-ai");

const expertise = [
  {
    number: "01",
    title: "Backend & data systems",
    copy:
      "PostgreSQL schemas, geospatial lookups, API contracts, and query plans that hold up under real traffic — not just in a notebook.",
    stack: "PostgreSQL · Redis · FastAPI · Python · REST",
  },
  {
    number: "02",
    title: "AI product engineering",
    copy:
      "Deterministic solvers, constraint programming, and LLM integration where a wrong answer is expensive. Human confirmation stays in the loop.",
    stack: "OR-Tools CP-SAT · simulation ranking · RAG pipelines · Python · TypeScript",
  },
  {
    number: "03",
    title: "Product surfaces",
    copy:
      "Interfaces that make complex systems legible. Mobile-first flows, editorial typography, and accessible structure from the first commit.",
    stack: "Next.js · React · TypeScript · Tailwind · Capacitor",
  },
];

const approach = [
  {
    number: "01",
    title: "Frame the real constraint",
    copy:
      "Understand the operational bottleneck before choosing a stack. For Railway AI that meant watching dispatchers resolve gridlock by hand, then modelling the actual decision they make.",
    tag: "Discovery",
  },
  {
    number: "02",
    title: "Choose a defensible model",
    copy:
      "Prefer systems that can explain themselves. Constraint solving and simulation-measured ranking over unexamined model confidence, because a safety-critical recommendation must survive a human review.",
    tag: "Architecture",
  },
  {
    number: "03",
    title: "Build the production seam",
    copy:
      "Schemas, API boundaries, failure modes, and observability. The demo is not the product; the seam between the model and the operator is.",
    tag: "Engineering",
  },
  {
    number: "04",
    title: "Ship, measure, keep the trail",
    copy:
      "Deploy, benchmark, and document the trade-offs. Every advisory action in Railway AI is written to an append-only SHA-256 audit chain instead of disappearing into a log.",
    tag: "Delivery",
  },
];

export default function HomePage() {
  return (
    <>
      <Navigation items={navigation.main} />

      <main className="relative">
        {/* ─── Identity poster ─────────────────────────────────────── */}
        <section className="poster-hero" aria-labelledby="hero-heading">
          <div className="poster-stage">
            <div className="poster-masthead" aria-hidden="true">
              <span>Portfolio — Vol. 01 / 2026</span>
              <span>Software Engineer · Backend &amp; AI Products</span>
              <span>India · Works globally</span>
            </div>

            <div className="poster-canvas">
              <div className="poster-word" aria-hidden="true">
                PORTFOLIO
              </div>

              <div className="poster-portrait">
                <Image
                  src="/assets/edited/hero-portrait.png"
                  alt=""
                  fill
                  priority
                  className="poster-portrait-img"
                  sizes="(max-width: 767px) 84vw, 46vw"
                />
              </div>

              <div className="poster-identity">
                <p className="poster-hello">Hello, I&apos;m</p>
                <h1 id="hero-heading" className="poster-name">
                  Madhu
                  <br />
                  Valurouthu
                </h1>
                <p className="poster-role">
                  Software engineer &amp; AI product builder
                </p>
                <p className="poster-blurb">
                  I build AI-powered products and backend systems that solve real
                  problems at scale — from rail traffic decision support to
                  consumer apps in production.
                </p>
                <div className="poster-actions">
                  <Link href="/work" className="link-underline">
                    See the work
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <a href={`mailto:${profile.email}`} className="link-underline muted">
                    <Mail size={13} aria-hidden="true" />
                    Start a conversation
                  </a>
                </div>
              </div>

              <div className="poster-facts" aria-label="Selected facts">
                <div className="poster-fact">
                  <b>01</b>
                  <span>SIH 2025 Grand Finale Runner-Up</span>
                </div>
                <div className="poster-fact">
                  <b>04</b>
                  <span>Flagship products shipped</span>
                </div>
                <div className="poster-fact">
                  <b>06</b>
                  <span>Engineering case studies</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Selected work ───────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="work-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Selected work</span>
                <h2 id="work-heading">Four products, four problems</h2>
              </div>
              <Link href="/work" className="link-underline head-link">
                All case studies
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="works-columns">
              <div className="works-column">
                {primaryProjects
                  .filter((_, index) => index % 2 === 0)
                  .map((project) => (
                    <WorkCard
                      key={project.slug}
                      project={project}
                      index={primaryProjects.indexOf(project)}
                    />
                  ))}
              </div>
              <div className="works-column works-column-offset">
                {primaryProjects
                  .filter((_, index) => index % 2 === 1)
                  .map((project) => (
                    <WorkCard
                      key={project.slug}
                      project={project}
                      index={primaryProjects.indexOf(project)}
                    />
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── Expertise ───────────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="expertise-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Capability</span>
                <h2 id="expertise-heading">Systems I build</h2>
              </div>
              <p className="head-note">
                The common thread: complex systems made legible, then shipped.
              </p>
            </div>

            <div className="expertise-grid">
              {expertise.map((item) => (
                <div key={item.number} className="expertise-col">
                  <span className="num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <p className="stack-line">{item.stack}</p>
                </div>
              ))}

              <div className="expertise-quote">
                <blockquote>
                  &ldquo;I care about the decision behind the feature, not the
                  framework around it.&rdquo;
                </blockquote>
                <span className="signature">— Madhu Valurouthu</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Engineering approach ────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="approach-heading">
          <div className="container-wide">
            <div className="section-head">
              <div>
                <span className="eyebrow">Method</span>
                <h2 id="approach-heading">How the work gets made</h2>
              </div>
              <p className="head-note">
                Four moves, repeated on every product — with the trade-offs
                written down.
              </p>
            </div>

            <div className="approach-list">
              {approach.map((step) => (
                <div key={step.number} className="approach-row">
                  <span className="num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  <span className="tag">{step.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SIH 2025 ────────────────────────────────────────────── */}
        {railway && (
          <section className="editorial-section" aria-labelledby="sih-heading">
            <div className="container-wide">
              <div className="sih-grid">
                <div className="sih-media">
                  <div className="sih-media-main">
                    <Image
                      src="/assets/originals/sih-2025-original.png"
                      alt="Madhu Valurouthu at the Smart India Hackathon 2025 Grand Finale"
                      width={713}
                      height={1599}
                      sizes="(max-width: 1024px) 78vw, 36vw"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="sih-media-secondary">
                    <Image
                      src="/assets/edited/sih-stylized-trophy.png"
                      alt="Madhu Valurouthu holding the Smart India Hackathon 2025 Runner-Up trophy"
                      width={1086}
                      height={1448}
                      sizes="(max-width: 1024px) 44vw, 20vw"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                </div>

                <div className="sih-copy">
                  <p className="award-line">Smart India Hackathon 2025 · Grand Finale</p>
                  <h2 id="sih-heading">
                    Runner-up,
                    <br />
                    <em>by design.</em>
                  </h2>
                  <p>
                    Railway AI is an advisory decision-support prototype for
                    rail conflicts. Controllers see a recommended action, the
                    constraints behind it, and the simulated effect — then
                    confirm or reject.
                  </p>
                  <p>
                    Conflict detection and Google OR-Tools CP-SAT produce
                    feasible schedules; every candidate is then measured in a
                    cloned simulation. The system never touches live
                    interlockings, and every decision is written to an
                    append-only SHA-256 audit chain.
                  </p>
                  <div className="sih-facts">
                    <div>
                      <b>08</b>
                      <span>Trains in the peak synthetic scenario</span>
                    </div>
                    <div>
                      <b>01</b>
                      <span>National finale runner-up</span>
                    </div>
                    <div>
                      <b>100%</b>
                      <span>Advisory, human-confirmed</span>
                    </div>
                  </div>
                  <div style={{ marginTop: "2.25rem" }}>
                    <Link href="/work/railway-ai" className="link-underline">
                      Read the technical deep dive
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ─── Personal intro ──────────────────────────────────────── */}
        <section className="editorial-section" aria-labelledby="about-heading">
          <div className="container-wide">
            <div className="intro-grid">
              <div className="intro-portrait">
                <div className="frame">
                  <Image
                    src="/assets/edited/about-portrait.png"
                    alt="Madhu Valurouthu seated in a studio portrait"
                    width={1086}
                    height={1448}
                    sizes="(max-width: 1024px) 80vw, 34vw"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <span className="caption">Madhu Valurouthu · India · 2026</span>
              </div>

              <div className="intro-copy">
                <p className="hello">Beyond the build</p>
                <h2 id="about-heading">
                  Engineer first.
                  <br />
                  Product always.
                </h2>
                <p>
                  I&apos;m Madhu — a software engineer who builds AI products and
                  backend systems. My work spans railway traffic optimisation,
                  consumer apps in production, and developer tools that make
                  engineering visible.
                </p>
                <p>
                  No academic credentials on this site: just shipped products,
                  measured outcomes, and the technical decisions behind them.
                  I&apos;m currently open to senior backend and AI product roles
                  where I can own a hard problem end to end.
                </p>
                <div className="actions">
                  <Link href="/about" className="link-underline">
                    Read the full story
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <a href={`mailto:${profile.email}`} className="link-underline muted">
                    <Mail size={13} aria-hidden="true" />
                    Say hello
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Closing ─────────────────────────────────────────────── */}
        <section className="closing" aria-labelledby="contact-heading">
          <div className="closing-bg" aria-hidden="true">
            <Image
              src="/assets/edited/coding-workspace.png"
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="closing-inner">
            <div className="container-wide">
              <p className="eyebrow" style={{ color: "var(--color-accent)" }}>
                Available for senior backend / AI roles
              </p>
              <h2 id="contact-heading">
                Let&apos;s build
                <br />
                <em>something hard.</em>
              </h2>
              <p className="closing-lede">
                If you&apos;re working on a system where correctness matters and
                the interface has to carry real complexity, I&apos;d like to hear
                about it.
              </p>
              <a href={`mailto:${profile.email}`} className="closing-email">
                madhuvalurouthu52@gmail.com
              </a>

              <div className="site-footer">
                <span>© 2026 Madhu Valurouthu · Built, not templated</span>
                <div className="footer-links">
                  {navigation.main.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}


/* ─── Selected-work card ─────────────────────────────────────────── */
function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="work-item">
      <Link
        href={`/work/${project.slug}`}
        style={{ display: "block" }}
      >
        <ProjectCover project={project} />
        <div className="work-meta">
          <h3>{project.title}</h3>
          <span className="index">0{index + 1} / 04</span>
        </div>
        <p className="work-tagline">{project.tagline}</p>
      </Link>
    </article>
  );
}
