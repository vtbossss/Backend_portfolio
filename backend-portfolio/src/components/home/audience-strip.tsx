import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";

const routes = [
  { question: "Hiring?", answer: "Engineering work", href: "/experience" },
  { question: "Building something?", answer: "Say hello", href: site.mailto },
  { question: "Following along?", answer: "The 12-month ledger", href: "/products" },
];

/** Routes each kind of visitor to the right place without making them read the whole page. */
export function AudienceStrip() {
  return (
    <section aria-label="Where to start" className="border-t border-border">
      <Container>
        <ul className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {routes.map((r, i) => (
            <li key={r.question} className={i === 0 ? "sm:pr-6" : "sm:px-6"}>
              <Link href={r.href} className="group flex items-center justify-between gap-4 py-6">
                <span>
                  <span className="block text-sm text-muted">{r.question}</span>
                  <span className="block font-medium">{r.answer}</span>
                </span>
                <span aria-hidden className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
