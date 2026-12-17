import type { Metadata } from "next";
import { ContactLinks } from "@/components/layout/contact-links";
import { Container } from "@/components/ui/container";
import { PageEnd } from "@/components/ui/page-end";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "A software developer in Bengaluru who likes backend systems, infrastructure and turning ideas into products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="I like building things that other people end up depending on." />
      <Container className="pb-16">
        {/* TODO(vaibhav): rewrite in your own voice. This is a factual first draft based on your plan. */}
        <div className="max-w-2xl space-y-5 text-lg text-pretty">
          <p>
            I&apos;m a software developer at {site.company} in {site.location.split(",")[0]}. I joined in February 2025
            as an apprentice and became a software developer in August 2025. Before that I studied Computer Science &amp;
            Design at Dayananda Sagar College of Engineering.
          </p>
          <p>
            Most of my work is backend: Python SDKs, ML platform automation, developer tooling and CI/CD. I&apos;m drawn to
            the layer underneath, the part of a system that has to be fast, documented and boring in the best way.
          </p>
          <p>
            I learn by building. Alongside work I&apos;m running a twelve-month experiment: ship one software product every
            month, put it in front of real users, and see what survives. Ideas I validate and ship go on the{" "}
            <TextLink href="/products">products page</TextLink>, including the ones that fail.
          </p>
        </div>
      </Container>
      <Section id="contact" eyebrow="Contact" title="Elsewhere">
        <ContactLinks />
        <p className="mt-6 text-sm text-muted">
          <TextLink href={site.links.resume}>Resume</TextLink>
        </p>
      </Section>
      <PageEnd href="/products" title="Products" hint="The 12-month challenge, as it happens." />
    </>
  );
}
