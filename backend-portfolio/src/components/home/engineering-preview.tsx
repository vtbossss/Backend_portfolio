import { themes } from "@/content/experience";
import { Spotlight } from "@/components/ui/spotlight";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";

/** Compact list of engineering themes linking to the full page. */
export function EngineeringPreview() {
  return (
    <Section
      id="engineering"
      index="02"
      eyebrow="Day job"
      title="Engineering at Target"
      action={<TextLink href="/experience" className="hidden text-sm sm:inline">All engineering</TextLink>}
    >
      <ul className="divide-y divide-border border-y border-border">
        {themes.map((t, i) => (
          <li key={t.id}>
            <Spotlight className="grid gap-1 py-4 sm:grid-cols-[3rem_16rem_1fr] sm:gap-6">
            <span className="font-mono text-xs text-faint sm:pt-1">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-medium text-balance">{t.title}</span>
            <span className="text-muted">{t.focus}</span>
          </Spotlight>
          </li>
        ))}
      </ul>
    </Section>
  );
}
