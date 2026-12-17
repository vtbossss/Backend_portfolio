import { site } from "@/lib/site";
import { CopyButton } from "@/components/ui/copy-button";
import { TextLink } from "@/components/ui/text-link";

/** Single list of ways to reach me. Reused by the home page, About and the footer. */
export function ContactLinks() {
  const rows: Array<{ label: string; href: string; text: string; copy?: boolean }> = [
    { label: "Email", href: site.mailto, text: site.email, copy: true },
    { label: "LinkedIn", href: site.links.linkedin, text: "linkedin.com/in/vtbossss" },
    { label: "GitHub", href: site.links.github, text: "github.com/vtbossss" },
    { label: "LeetCode", href: site.links.leetcode, text: "leetcode.com/u/vtboss" },
  ];
  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-8">
          <dt className="w-24 font-mono text-xs uppercase tracking-widest text-faint">{row.label}</dt>
          <dd className="flex items-center gap-4">
            <TextLink href={row.href}>{row.text}</TextLink>
            {row.copy && <CopyButton value={row.text} label="Copy email address" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
