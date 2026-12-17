import { projects } from "@/content/projects";
import { Spotlight } from "@/components/ui/spotlight";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";

const FEATURED = 4;

/** Short list of personal projects; the full list lives at /projects. */
export function ProjectsPreview() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Personal projects"
      title="Things I built to learn"
      action={<TextLink href="/projects" className="hidden text-sm sm:inline">All projects</TextLink>}
    >
      <ul className="divide-y divide-border border-y border-border">
        {projects.slice(0, FEATURED).map((p) => (
          <li key={p.slug}>
            <Spotlight className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
            <span className="font-medium">{p.name}</span>
            <span className="text-muted">{p.summary}</span>
          </Spotlight>
          </li>
        ))}
      </ul>
    </Section>
  );
}
