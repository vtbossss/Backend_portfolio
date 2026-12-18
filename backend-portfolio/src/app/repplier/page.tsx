import type { Metadata } from "next";
import Link from "next/link";
import { BulletList } from "@/components/repplier/bullet-list";
import { NumberedSteps } from "@/components/repplier/numbered-steps";
import { SupportContact } from "@/components/repplier/support-contact";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { repplier } from "@/content/repplier";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Repplier",
  description:
    "Repplier is an AI copilot that helps a small business draft replies to its Google reviews. A person approves every reply before it is posted.",
  path: "/repplier",
});

export default function RepplierPage() {
  return (
    <>
      <PageHeader eyebrow="Repplier" title="Draft replies to Google reviews. Approve each one before it posts.">
        <p>
          Repplier is an AI copilot that helps a small business draft replies to its Google reviews. A person reviews
          and approves every reply.
        </p>
        <p className="mt-4 text-base">
          Built and run by Vaibhav Tiwari. Today it is used for one business:{" "}
          <TextLink href={repplier.firstBusinessUrl}>Mozo Momos</TextLink>, a restaurant in Bhopal, India, whose Google
          Business Profile I own and manage. Repplier is an independent product and is not affiliated with, endorsed
          by, or approved by Google.
        </p>
      </PageHeader>

      <Section id="what" index="01" eyebrow="What it does" title="Three steps">
        <NumberedSteps steps={repplier.steps} />
      </Section>

      <Section id="access" index="02" eyebrow="Google access" title="Why Repplier needs Google Business Profile API access">
        <p className="mb-4 max-w-2xl text-muted">Repplier asks for access to three Google Business Profile APIs:</p>
        <BulletList items={repplier.accessReasons} />
        <p className="mt-6 max-w-2xl">{repplier.notDone}</p>
      </Section>

      <Section id="scope" index="03" eyebrow="Who uses it" title="One business today">
        <BulletList items={repplier.scopeToday} />
        <h3 className="mb-3 mt-8 font-medium">If this changes</h3>
        <BulletList items={repplier.scopeLater} />
      </Section>

      <Section id="connect" index="04" eyebrow="Connecting" title="How the connection works">
        <BulletList items={repplier.connect} />
      </Section>

      <Section id="data" index="05" eyebrow="Your data" title="How review data is used">
        <BulletList items={repplier.dataUse} />
        <p className="mt-6 text-sm">
          Full details are in the <Link href="/repplier/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
        </p>
      </Section>

      <Section id="control" index="06" eyebrow="Human in control" title="A person approves every reply">
        <BulletList items={repplier.humanControl} />
      </Section>

      <Section id="contact" index="07" eyebrow="Contact" title="Support">
        <p className="mb-3 text-muted">Questions, or requests to disconnect or delete your data:</p>
        <SupportContact />
      </Section>
    </>
  );
}
