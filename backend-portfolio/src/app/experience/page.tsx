import type { Metadata } from "next";
import { KeyFacts } from "@/components/experience/key-facts";
import { ThemeBlock } from "@/components/experience/theme-block";
import { ThemeJump } from "@/components/experience/theme-jump";
import { ContactLinks } from "@/components/layout/contact-links";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { PageEnd } from "@/components/ui/page-end";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { credentials, education, roles, themes } from "@/content/experience";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Engineering",
  description: "Backend systems, Python SDKs and ML platform infrastructure work at Target.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Engineering" title={`Backend and ML platform engineering at ${site.company}.`}>
        <p>
          I build the tooling and infrastructure around ML workflows. This page describes the work at a high level;
          internal systems, names and details are deliberately left out.
        </p>
      </PageHeader>

      <KeyFacts />

      <Container className="pb-12">
        <ol className="divide-y divide-border border-y border-border">
          {roles.map((r) => (
            <li key={r.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
              <span className="font-medium">{r.title}, {site.company}</span>
              <span className="font-mono text-sm text-faint">{r.period}</span>
            </li>
          ))}
        </ol>
      </Container>

      <Section id="themes" eyebrow="Themes" title="What I work on">
        <ThemeJump themes={themes} />
        <div className="divide-y divide-border border-y border-border">
          {themes.map((t) => <ThemeBlock key={t.id} theme={t} />)}
        </div>
      </Section>

      <Section id="education" eyebrow="Background" title="Education and certifications">
        <p>{education.degree}</p>
        <p className="text-muted">{education.school}, {education.period}</p>
        <ul className="mt-6 space-y-2">
          {credentials.map((c) => <li key={c.name}><TextLink href={c.url}>{c.name}</TextLink></li>)}
        </ul>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Get in touch"><ContactLinks /></Section>
      <PageEnd href="/projects" title="Projects" hint="Things I built to learn, outside of work." />
    </>
  );
}
