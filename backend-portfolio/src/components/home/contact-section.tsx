import { ContactLinks } from "@/components/layout/contact-links";
import { Section } from "@/components/ui/section";

export function ContactSection() {
  return (
    <Section id="contact" index="04" eyebrow="Contact" title="Say hello">
      <p className="mb-6 max-w-xl text-muted">
        Open to conversations about engineering roles, collaboration, and what you&apos;re building.
      </p>
      <ContactLinks />
    </Section>
  );
}
