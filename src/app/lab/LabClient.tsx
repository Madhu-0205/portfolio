"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/dom/SocialIcons";
import Navigation from "@/components/dom/Navigation";
import { navigation } from "@/content/navigation";

// Lazy-load all 3D components - only on /lab route
const CanvasWrapper = dynamic(() => import("@/components/canvas/CanvasWrapper"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#050505",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "var(--font-mono)",
        fontSize: "0.75rem",
        color: "var(--color-fg-muted)",
        zIndex: 1000,
      }}
      aria-label="Initializing WebGL system"
    >
      INITIALIZING_WEBGL_SYSTEM...
    </div>
  ),
});

const ScrollProvider = dynamic(() => import("@/components/dom/ScrollProvider"), { ssr: false });
const GridOverlay = dynamic(() => import("@/components/dom/GridOverlay"), { ssr: false });
const CmdMenu = dynamic(() => import("@/components/dom/CmdMenu"), { ssr: false });
const CaseStudyDrawer = dynamic(() => import("@/components/dom/CaseStudyDrawer"), { ssr: false });
const HQLedger = dynamic(() => import("@/components/dom/HQLedger"), { ssr: false });
const NarrativeOverlay = dynamic(() => import("@/components/dom/NarrativeOverlay"), { ssr: false });
const AccessibilityHelper = dynamic(() => import("@/components/dom/AccessibilityHelper"), { ssr: false });

/* ─── Static Hero (Server-rendered fallback for reduced-motion) ───────────── */
function StaticHero() {
  return (
    <section
      id="static-hero"
      aria-label="MADHU//OS — 3D Portfolio Experience"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6"
      style={{ pointerEvents: "none" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center px-6">
        <p className="meta mb-6" style={{ color: "var(--color-accent)" }}>
          MADHU//OS — LAB
        </p>
        <h1 className="display-xl mb-6" style={{ color: "var(--color-fg-primary)" }}>
          Madhu Valurouthu
        </h1>
        <p className="body-lg editorial mb-8 max-w-xl" style={{ color: "var(--color-fg-secondary)" }}>
          &ldquo;I turn ambitious ideas into working products.&rdquo;
        </p>
        <p className="meta mb-12" style={{ color: "var(--color-fg-muted)" }}>
          Creative Developer · AI Product Builder
        </p>
        <div className="flex flex-wrap gap-4 justify-center pointer-events-auto">
          <a
            href="https://github.com/Madhu-0205"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <GitHubIcon size={14} aria-hidden="true" />
            GitHub
          </a>
          <a
            href="#chapter-light"
            className="btn btn-primary"
          >
            Enter the Gallery
            <ArrowLeft size={14} className="-rotate-90" aria-hidden="true" />
          </a>
        </div>
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" aria-hidden="true">
          <p className="meta">Scroll to explore</p>
          <div className="w-px h-12 bg-linear-to-b from-accent to-transparent" />
        </div>
      </div>
    </section>
  );
}

export default function LabClient() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <>
      <Navigation items={navigation.main} />

      <main className="relative min-h-screen">
        {/* Reduced-motion users get a static, fully readable page. The 3D tree
            is also hidden by CSS before hydration so nothing flashes. */}
        {!reduceMotion && (
          <div className="lab-3d">
            {/* ─── Accessibility Helper ────────────────────────────────── */}
            <AccessibilityHelper />

            {/* ─── 3D WebGL Canvas Layer (Fixed Background) ────────────── */}
            <CanvasWrapper />

            {/* ─── Persistent HUD & Navigation UI ──────────────────────── */}
            <GridOverlay />
            <CmdMenu />
            <CaseStudyDrawer />
            <HQLedger />

            {/* ─── Fixed Narrative Typography Layer ────────────────────── */}
            <NarrativeOverlay />

            {/* ─── Scroll Spacers (Foreground) ─────────────────────────── */}
            <ScrollProvider>
              <StaticHero />
              <div id="chapter-light" style={{ height: "150vh" }} />
              <div id="chapter-vision" style={{ height: "160vh" }} />
              <div id="chapter-world" style={{ height: "150vh" }} />
              <div id="chapter-journey" style={{ height: "160vh" }} />
              <div id="chapter-manifesto" style={{ height: "220vh" }} />
            </ScrollProvider>
          </div>
        )}

        <div className="lab-fallback">
          <div className="container-narrow lab-fallback-inner">
            <p className="eyebrow">MADHU//OS — Lab · reduced motion</p>
            <h1 className="display-lg">Madhu Valurouthu</h1>
            <p className="editorial lab-fallback-lede">
              &ldquo;I turn ambitious ideas into working products.&rdquo;
            </p>
            <p className="meta lab-fallback-role">
              Creative Developer · AI Product Builder
            </p>
            <p className="body lab-fallback-copy">
              The 3D observatory is paused because your system prefers reduced
              motion. The same work lives in the editorial portfolio, fully
              readable and static.
            </p>
            <div className="poster-actions">
              <Link href="/" className="link-underline">
                <ArrowLeft size={13} aria-hidden="true" />
                Editorial portfolio
              </Link>
              <Link href="/work" className="link-underline muted">
                Case studies
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <a
                href="https://github.com/Madhu-0205"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline muted"
              >
                <GitHubIcon size={14} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* ─── Return Link ─────────────────────────────────────────────── */}
        <div className="lab-return fixed bottom-6 left-6 z-overlay" style={{ pointerEvents: "auto" }}>
          <Link
            href="/"
            className="btn btn-secondary flex items-center gap-2"
            aria-label="Return to editorial portfolio"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>
      </main>
    </>
  );
}
