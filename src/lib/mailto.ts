/**
 * Compose the mailto: URL used by the contact form.
 *
 * Kept as a dependency-free pure function so the exact recipient, subject and
 * body can be verified without opening a mail client.
 */
export function buildMailtoHref({
  to,
  name,
  email,
  message,
}: {
  to: string;
  name: string;
  email: string;
  message: string;
}): string {
  const subject = encodeURIComponent(
    `Portfolio enquiry${name ? ` — ${name}` : ""}`
  );
  const body = encodeURIComponent(
    `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
