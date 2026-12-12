"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/dom/SocialIcons";
import { profile } from "@/content/profile";
import type { NavigationItem } from "@/types/project";

interface NavigationProps {
  items: NavigationItem[];
}

export default function Navigation({ items }: NavigationProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isMobileMenuOpen]);

  // Focus the panel on open, restore the trigger on close, and keep Tab inside.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  // Return focus to the trigger after the menu closes.
  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    triggerRef.current?.focus();
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="site-header" data-scrolled={isScrolled} role="banner">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" className="brand-mark">
          <b>MADHU</b>
          <span className="slash" aria-hidden="true">
            {"//"}
          </span>
          <span>VALUROUTHU</span>
        </Link>

        <div className="nav-links">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              data-active={isActive(item.href)}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <span className="nav-status" aria-label="Currently open to senior backend and AI roles">
          <i aria-hidden="true" />
          Open to work
        </span>

        <button
          ref={triggerRef}
          className="lg:hidden flex items-center justify-center p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          style={{ color: "var(--color-fg-primary)", background: "transparent" }}
        >
          {isMobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="lg:hidden fixed inset-0 z-modal flex flex-col justify-between px-7 pt-24 pb-10 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{ background: "#050505" }}
        >
          <button
            className="absolute top-5 right-5 p-2"
            onClick={closeMenu}
            aria-label="Close menu"
            style={{ color: "var(--color-fg-muted)", background: "transparent" }}
          >
            <X size={24} aria-hidden="true" />
          </button>

          <div className="flex flex-col gap-1">
            {items.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="display-md"
                  style={{
                    color: active ? "var(--color-accent)" : "var(--color-fg-primary)",
                    padding: "0.55rem 0",
                    borderBottom: "1px solid var(--rule)",
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.9rem",
                  }}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="meta" style={{ color: "var(--color-fg-subtle)" }}>
                    0{index + 1}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-4">
            <a href={`mailto:${profile.email}`} className="link-underline" onClick={closeMenu}>
              <Mail size={14} aria-hidden="true" />
              {profile.email}
            </a>
            <div className="flex items-center gap-5" style={{ color: "var(--color-fg-muted)" }}>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon size={18} />
              </a>
              <a href={profile.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <XIcon size={18} />
              </a>
            </div>
            <p className="meta" style={{ color: "var(--color-fg-subtle)" }}>
              India · UTC+5:30 · Open to remote roles
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
