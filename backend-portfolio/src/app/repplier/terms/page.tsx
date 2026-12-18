import type { Metadata } from "next";
import { LegalPage } from "@/components/repplier/legal-page";
import { repplier } from "@/content/repplier";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Repplier terms",
  description: "Terms of use for Repplier, an AI copilot that drafts replies to Google reviews.",
  path: "/repplier/terms",
});

export default function RepplierTermsPage() {
  return (
    <LegalPage
      title="Terms"
      intro="Short, plain terms for using Repplier."
      sections={repplier.terms}
      withContact
    />
  );
}
