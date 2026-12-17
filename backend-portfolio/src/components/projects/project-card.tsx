import Image from "next/image";
import type { Project } from "@/content/types";
import { Spotlight } from "@/components/ui/spotlight";
import { TagList } from "@/components/ui/tag-list";
import { TextLink } from "@/components/ui/text-link";

/** A personal project: screenshot beside text. Not a product, so no status badge. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <li>
      <Spotlight className="grid gap-5 py-8 md:grid-cols-[16rem_1fr] md:gap-8">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes="(min-width: 768px) 256px, 100vw"
        className="aspect-[16/10] w-full rounded-md border border-border bg-surface object-cover object-top"
      />
      <div>
        <h2 className="text-lg font-medium">{project.name}</h2>
        <p className="mt-2 text-muted text-pretty">{project.description}</p>
        <div className="mt-3"><TagList items={project.stack} label={`${project.name} technologies`} /></div>
        <p className="mt-4 flex gap-5 text-sm">
          <TextLink href={project.repoUrl}>Source</TextLink>
          {project.liveUrl && <TextLink href={project.liveUrl}>Live</TextLink>}
        </p>
      </div>
      </Spotlight>
    </li>
  );
}
