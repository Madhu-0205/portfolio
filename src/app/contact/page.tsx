import { Metadata } from "next";
import Image from "next/image";
import { Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { navigation } from "@/content/navigation";
import Navigation from "@/components/dom/Navigation";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/dom/SocialIcons";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch — I'm open to senior backend and AI product roles. Let's talk about your hardest problems.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Madhu Valurouthu",
    description:
      "Get in touch — I'm open to senior backend and AI product roles.",
    type: "website",
  },
};

const channels = [
  {
    name: "GitHub",
    note: "Daily commits, open source, experiments",
    handle: "github.com/Madhu-0205",
    href: profile.github,
    Icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    note: "Professional updates, career history",
    handle: "linkedin.com/in/madhuvalurouthu",
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
  {
    name: "X",
    note: "Engineering notes, product takes",
    handle: "x.com/madhuvalurouthu",
    href: profile.twitter,
    Icon: XIcon,
  },
];

const expectations = [
  {
    question: "What roles are you looking for?",
    answer:
      "Senior backend engineer, AI product engineer, founding engineer, or technical co-founder. I want to own complex problems end to end — from architecture to production.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. Based in India (UTC+5:30) with overlap for US and EU hours. Fully remote or hybrid — I optimise for async communication and clear documentation.",
  },
  {
    question: "What is your stack?",
    answer:
      "Python (FastAPI, Django, OR-Tools), TypeScript (Next.js, React), PostgreSQL, Redis, vector databases, AWS and GCP. I pick the tool the problem needs.",
  },
  {
    question: "Can I see the code?",
    answer:
      "Most product work is private, but the open-source work is on GitHub. I'm happy to walk through architecture decisions on a call.",
  },
  {
    question: "How do you work?",
    answer:
      "Iterative and docs-first, test-driven where it matters. Small pull requests, clear commit history, decisions made reversible. Strong opinions, loosely held.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navigation items={navigation.main} />

      <main className="pt-20 lg:pt-24 min-h-screen bg-hero">
        <div className="container-wide">
          {/* ─── Direct line ────────────────────────────────────────── */}
          <section
            className="editorial-section no-rule"
            style={{ paddingTop: "clamp(2rem, 5vw, 4rem)" }}
            aria-labelledby="contact-heading"
          >
            <div className="poster-masthead" style={{ marginBottom: "clamp(2rem, 4vw, 3.5rem)" }}>
              <span>Contact · direct line</span>
              <span>Open to senior backend / AI product roles</span>
              <span>India · UTC+5:30</span>
            </div>

            <div className="contact-hero-grid">
              <div>
                <p className="eyebrow">No gatekeepers</p>
                <h1 id="contact-heading" className="display-xl" style={{ marginBottom: "1.5rem" }}>
                  Let&apos;s talk
                </h1>
                <p
                  className="editorial"
                  style={{
                    fontSize: "clamp(1.1rem, 1.9vw, 1.5rem)",
                    lineHeight: 1.6,
                    color: "var(--color-fg-secondary)",
                    maxWidth: "44ch",
                    marginBottom: "1.5rem",
                  }}
                >
                  I&apos;m open to roles where I can own a hard problem end to
                  end — AI-native products, backend systems at scale, or a
                  founding team that ships.
                </p>
                <p className="body" style={{ maxWidth: "52ch", marginBottom: "2rem" }}>
                  Direct conversations only. No recruiters or agencies. Tell me
                  what you&apos;re building and where it hurts; I&apos;ll reply
                  personally.
                </p>

                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Portfolio enquiry — Madhu Valurouthu",
                  )}`}
                  className="contact-email"
                >
                  <Mail size={18} aria-hidden="true" />
                  {profile.email}
                </a>

                <dl className="case-facts" style={{ marginTop: "2.5rem" }}>
                  <div>
                    <dt>Based</dt>
                    <dd>India · works globally</dd>
                  </div>
                  <div>
                    <dt>Time zone</dt>
                    <dd>UTC+5:30 · flexible overlap</dd>
                  </div>
                  <div>
                    <dt>Response</dt>
                    <dd>Within one working day</dd>
                  </div>
                  <div>
                    <dt>Formats</dt>
                    <dd>Full-time · contract · founding</dd>
                  </div>
                </dl>
              </div>

              <div className="contact-form-panel">
                <div className="contact-form-head">
                  <span className="eyebrow">Compose</span>
                  <h2>Send a message</h2>
                  <p>
                    This opens your email client with the message already
                    written. Nothing is sent from this page.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </section>

          {/* ─── Channels ───────────────────────────────────────────── */}
          <section className="editorial-section" aria-labelledby="channels-heading">
            <div className="section-head">
              <div>
                <span className="eyebrow">01 / Elsewhere</span>
                <h2 id="channels-heading">Other ways in</h2>
              </div>
              <p className="head-note">Active in public, in different registers.</p>
            </div>

            <div className="channel-list">
              {channels.map(({ name, note, handle, href, Icon }, index) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-row"
                >
                  <span className="channel-index">0{index + 1}</span>
                  <span className="channel-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="channel-name">{name}</span>
                  <span className="channel-note">{note}</span>
                  <span className="channel-handle">{handle}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {/* ─── Workspace ──────────────────────────────────────────── */}
          <section className="editorial-section" aria-labelledby="workspace-heading">
            <div className="section-head">
              <div>
                <span className="eyebrow">02 / The desk</span>
                <h2 id="workspace-heading">Where the work happens</h2>
              </div>
              <p className="head-note">
                One screen, one keyboard, and a deadline.
              </p>
            </div>

            <figure className="contact-workspace">
              <div className="contact-workspace-frame">
                <Image
                  src="/assets/edited/coding-workspace.png"
                  alt="Coding workspace with a laptop and terminal open in low light"
                  width={1086}
                  height={1448}
                  sizes="(max-width: 1024px) 100vw, 82vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <figcaption>
                Working setup · building the next case study · 2026
              </figcaption>
            </figure>
          </section>

          {/* ─── Expectations ───────────────────────────────────────── */}
          <section className="editorial-section" aria-labelledby="expectations-heading">
            <div className="section-head">
              <div>
                <span className="eyebrow">03 / Expectations</span>
                <h2 id="expectations-heading">What to expect</h2>
              </div>
              <p className="head-note">
                Straight answers before we spend each other&apos;s time.
              </p>
            </div>

            <div className="contact-faq">
              {expectations.map((item, index) => (
                <details key={item.question} className="contact-faq-item">
                  <summary>
                    <span className="faq-index">0{index + 1}</span>
                    <h3>{item.question}</h3>
                    <span className="faq-mark" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ─── Closing ────────────────────────────────────────────── */}
          <section
            className="editorial-section"
            aria-labelledby="closing-heading"
            style={{ paddingBottom: "clamp(5rem, 9vw, 9rem)" }}
          >
            <div className="section-head" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <span className="eyebrow">Ready when you are</span>
                <h2
                  id="closing-heading"
                  style={{ fontSize: "clamp(2.4rem, 6vw, 5.5rem)" }}
                >
                  Bring the hard
                  <br />
                  problem.
                </h2>
              </div>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Portfolio enquiry — Madhu Valurouthu",
                )}`}
                className="link-underline head-link"
              >
                <Mail size={13} aria-hidden="true" />
                {profile.email}
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
