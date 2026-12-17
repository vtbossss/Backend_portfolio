import type { ExperienceTheme } from "@/content/types";
import { TagList } from "@/components/ui/tag-list";

/** One engineering theme: what the area is, what was built, and with what. */
export function ThemeBlock({ theme }: { theme: ExperienceTheme }) {
  return (
    <article aria-labelledby={theme.id} className="grid gap-4 py-8 md:grid-cols-[16rem_1fr] md:gap-8">
      <h3 id={theme.id} className="text-lg font-medium text-balance">{theme.title}</h3>
      <div>
        <p className="text-muted">{theme.focus}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-faint">
          {theme.work.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="mt-4"><TagList items={theme.tools} label={`${theme.title} tools`} /></div>
      </div>
    </article>
  );
}
