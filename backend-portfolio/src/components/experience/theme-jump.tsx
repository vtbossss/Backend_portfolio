import type { ExperienceTheme } from "@/content/types";

/** Anchor links to each theme block. Scroll offset is handled by `scroll-padding-top` on <html>. */
export function ThemeJump({ themes }: { themes: ExperienceTheme[] }) {
  return (
    <nav aria-label="Jump to a theme" className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {themes.map((t) => (
        <a key={t.id} href={`#${t.id}`} className="text-muted underline decoration-border-strong underline-offset-4 hover:text-fg hover:decoration-fg">
          {t.title}
        </a>
      ))}
    </nav>
  );
}
