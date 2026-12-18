import type { Metadata } from "next";
import { LegalPage } from "@/components/repplier/legal-page";
import { repplier } from "@/content/repplier";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Repplier privacy policy",
  description:
    "What data Repplier collects from Google Business Profile, why, how long it is kept, and how to disconnect or delete it.",
  path: "/repplier/privacy",
});

export default function RepplierPrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How Repplier handles the Google data you connect, and how to remove it."
      sections={repplier.privacy}
      withContact
    />
  );
}
