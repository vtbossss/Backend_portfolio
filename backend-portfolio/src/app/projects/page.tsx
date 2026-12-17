import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { PageEnd } from "@/components/ui/page-end";
import { PageHeader } from "@/components/ui/page-header";
import { TextLink } from "@/components/ui/text-link";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Personal and academic engineering projects: Django APIs, real-time data pipelines and web apps.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Things I built to learn.">
        <p>
          Personal and academic projects, mostly backend. They aren&apos;t customer-facing products; those are on the{" "}
          <TextLink href="/products">products page</TextLink>.
        </p>
      </PageHeader>
      <Container className="pb-24">
        <ul className="divide-y divide-border border-y border-border">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </ul>
      </Container>
      <PageEnd href="/about" title="About" hint="Background, and what I like building." />
    </>
  );
}
