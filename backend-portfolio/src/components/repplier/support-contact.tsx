import { repplier } from "@/content/repplier";
import { TextLink } from "@/components/ui/text-link";

/** Support address, or a clearly marked placeholder until the owner supplies one. Never guess an address. */
export function SupportContact() {
  if (repplier.supportEmail) {
    return <TextLink href={`mailto:${repplier.supportEmail}`}>{repplier.supportEmail}</TextLink>;
  }
  return (
    <span className="inline-block rounded-md border border-dashed border-accent px-3 py-1.5 font-mono text-sm text-accent">
      [Support email to be added by the owner]
    </span>
  );
}
