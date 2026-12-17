import { education } from "@/content/experience";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";

/** At-a-glance facts for people who will not read the whole page. */
export function KeyFacts() {
  const facts = [
    { label: "At Target since", value: "Feb 2025" },
    { label: "Focus", value: "Backend · ML platform" },
    { label: "Based in", value: site.location.split(",")[0] ?? site.location },
    { label: "Education", value: `${education.degree.replace("B.E. in ", "B.E. ")}, ${education.period.split("– ")[1]}` },
  ];
  return (
    <Container className="pb-10">
      <dl className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="bg-bg p-4">
            <dt className="font-mono text-[11px] uppercase tracking-widest text-faint">{f.label}</dt>
            <dd className="mt-1 text-sm font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
