import type { LegalSection } from "@/content/types";
import { repplier } from "@/content/repplier";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { TextLink } from "@/components/ui/text-link";
import { formatDate } from "@/lib/format";
import { SupportContact } from "./support-contact";

interface LegalPageProps {
  title: string;
  intro: string;
  sections: LegalSection[];
  /** Adds a final "Contact" section with the support address. */
  withContact?: boolean;
}

/** Renders a privacy-policy or terms page from typed sections. */
export function LegalPage({ title, intro, sections, withContact }: LegalPageProps) {
  return (
    <>
      <PageHeader eyebrow="Repplier" title={title}>
        <p>{intro}</p>
        <p className="mt-2 font-mono text-xs text-faint">Last updated {formatDate(repplier.legalUpdatedOn)}</p>
      </PageHeader>
      <Container className="pb-24">
        <div className="max-w-2xl space-y-10">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id} className="text-xl font-semibold tracking-tight">{s.title}</h2>
              {s.paragraphs?.map((p) => <p key={p} className="mt-3 text-muted text-pretty">{p}</p>)}
              {s.items && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-faint">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              )}
              {s.link && <p className="mt-3"><TextLink href={s.link.href}>{s.link.label}</TextLink></p>}
            </section>
          ))}
          {withContact && (
            <section aria-labelledby="contact">
              <h2 id="contact" className="text-xl font-semibold tracking-tight">Contact</h2>
              <p className="mt-3 text-muted">Questions, or requests to disconnect or delete your data:</p>
              <p className="mt-3"><SupportContact /></p>
            </section>
          )}
        </div>
      </Container>
    </>
  );
}
