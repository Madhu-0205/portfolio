/**
 * Site navigation structure
 */

import type { SiteNavigation } from "@/types/project";

export const navigation: SiteNavigation = {
  main: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Lab", href: "/lab" },
    { label: "Contact", href: "/contact" },
  ],
  footer: [
    { label: "GitHub", href: "https://github.com/Madhu-0205", external: true },
    { label: "LinkedIn", href: "https://linkedin.com/in/madhuvalurouthu", external: true },
    { label: "Twitter", href: "https://x.com/madhuvalurouthu", external: true },
    { label: "Email", href: "mailto:madhuvalurouthu52@gmail.com", external: true },
  ],
} as const;