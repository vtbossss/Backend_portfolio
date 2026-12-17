import { getProducts } from "./products";
import { nav, site } from "./site";

export interface Command {
  id: string;
  label: string;
  /** Secondary text, also searched. */
  hint?: string;
  /** Extra search terms that are not shown. */
  keywords?: string;
  href: string;
  group: "Pages" | "Products" | "Links";
}

/** Everything the Cmd+K menu can do. Built on the server so the client receives plain data. */
/** Alternate words people might type for each page. */
const pageKeywords: Record<string, string> = {
  "/products": "product ledger challenge startups",
  "/experience": "experience work job career target resume engineering",
  "/projects": "projects side personal github code",
  "/now": "now current building learning",
  "/about": "about bio background me",
};

export function getCommands(): Command[] {
  return [
    { id: "home", label: "Home", keywords: "start landing", href: "/", group: "Pages" },
    ...nav.map((n): Command => ({ id: n.href, label: n.label, keywords: pageKeywords[n.href], href: n.href, group: "Pages" })),
    ...getProducts().map((p): Command => ({
      id: `product-${p.slug}`,
      label: p.name,
      hint: p.tagline,
      href: `/products/${p.slug}`,
      group: "Products",
    })),
    { id: "github", label: "GitHub", hint: "github.com/vtbossss", href: site.links.github, group: "Links" },
    { id: "linkedin", label: "LinkedIn", hint: "linkedin.com/in/vtbossss", href: site.links.linkedin, group: "Links" },
    { id: "leetcode", label: "LeetCode", href: site.links.leetcode, group: "Links" },
    { id: "resume", label: "Resume", keywords: "cv", hint: "Opens Google Drive", href: site.links.resume, group: "Links" },
    { id: "email", label: "Email", keywords: "contact mail hello", hint: site.email, href: site.mailto, group: "Links" },
  ];
}
