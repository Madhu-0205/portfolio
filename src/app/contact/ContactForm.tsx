"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { buildMailtoHref } from "@/lib/mailto";
import { Send, Mail, Check } from "lucide-react";

/**
 * Contact form that composes a pre-filled email via mailto.
 * No third-party endpoint — nothing here pretends to send somewhere it doesn't.
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 20) newErrors.message = "Message too short (min 20 chars)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus("submitting");
    
    try {
      window.location.href = buildMailtoHref({
        to: profile.email,
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid sm:grid-2 gap-5">
        <div>
          <label htmlFor="name" className="label">
            Name
          </label>
          <div className="relative">
            <input
              type="text"
              id="name"
              name="name"
              className={`input ${errors.name ? "border-error" : ""}`}
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
              placeholder="Your name"
              disabled={status === "submitting"}
            />
            {errors.name && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-caption" style={{ color: "var(--color-error)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              </span>
            )}
          </div>
          {errors.name && <p className="caption mt-1" style={{ color: "var(--color-error)" }}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              className={`input ${errors.email ? "border-error" : ""}`}
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="your@email.com"
              disabled={status === "submitting"}
            />
            {errors.email && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-caption" style={{ color: "var(--color-error)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              </span>
            )}
          </div>
          {errors.email && <p className="caption mt-1" style={{ color: "var(--color-error)" }}>{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <div className="relative">
          <textarea
            id="message"
            name="message"
            className={`input min-h-[140px] resize-y ${errors.message ? "border-error" : ""}`}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="What&apos;s on your mind? (20+ characters)"
            disabled={status === "submitting"}
          />
          {errors.message && (
            <span className="absolute right-3 top-3 text-caption" style={{ color: "var(--color-error)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </span>
          )}
        </div>
        {errors.message && <p className="caption mt-1" style={{ color: "var(--color-error)" }}>{errors.message}</p>}
      </div>

      <button 
        type="submit" 
        className="btn btn-primary w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" && <svg className="animate-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" strokeOpacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/></svg>}
        {status === "success" ? (
          <>
            <Check size={16} aria-hidden="true" />
            Composed
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Compose Email
          </>
        )}
      </button>

      {status === "success" && (
        <div
          className="p-4 rounded-xl text-center animate-fade-in"
          style={{
            background: "var(--color-success-muted)",
            border: "1px solid var(--color-success)",
          }}
        >
          <p className="body" style={{ color: "var(--color-success)" }}>
            Your email client should have opened with the message pre-filled. If
            it didn&apos;t, email directly at{" "}
            <a href={`mailto:${profile.email}`} className="underline font-medium">
              {profile.email}
            </a>
            .
          </p>
        </div>
      )}

      {status === "error" && (
        <div
          className="p-4 rounded-xl text-center animate-fade-in"
          style={{
            background: "var(--color-error-muted)",
            border: "1px solid var(--color-error)",
          }}
        >
          <p className="body" style={{ color: "var(--color-error)" }}>
            Something went wrong. Please email directly at{" "}
            <a href={`mailto:${profile.email}`} className="underline font-medium">
              {profile.email}
            </a>
            .
          </p>
        </div>
      )}

      <p className="caption text-center" style={{ color: "var(--color-fg-subtle)" }}>
        Or email directly:{" "}
        <a href={`mailto:${profile.email}`} className="text-accent hover:underline font-medium">
          <Mail size={11} className="inline-block align-middle mr-1" aria-hidden="true" />
          {profile.email}
        </a>
      </p>
    </form>
  );
}