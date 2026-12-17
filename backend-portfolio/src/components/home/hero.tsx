import { site } from "@/lib/site";
import { ProductLedger } from "@/components/products/product-ledger";
import { Accent } from "@/components/ui/accent";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";
import { TextLink } from "@/components/ui/text-link";

/** Staggered entrance index for the `.rise` animation. */
const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-20 pt-16 sm:pb-28 sm:pt-28">
      <Container className="grid items-end gap-14 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div>
          <p className="rise mb-6 font-mono text-xs uppercase tracking-widest text-faint" style={step(0)}>
            {site.name} · {site.role}, {site.company} · {site.location}
          </p>
          <h1
            id="hero-heading"
            className="rise max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-7xl lg:text-6xl"
            style={step(1)}
          >
            Building software, infrastructure and <Accent>products.</Accent>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg text-muted text-pretty" style={step(2)}>
            I&apos;m Vaibhav, a software developer focused on backend engineering and ML infrastructure. Outside work,
            I&apos;m building and shipping independent software products, one experiment at a time.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={step(3)}>
            <LinkButton href="/experience">Engineering work</LinkButton>
            <LinkButton href="/products" variant="secondary">Products</LinkButton>
          </div>
          <p className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" style={step(4)}>
            <TextLink href={site.links.github}>GitHub</TextLink>
            <TextLink href={site.links.linkedin}>LinkedIn</TextLink>
            <TextLink href={site.links.resume}>Resume</TextLink>
          </p>
        </div>
        <div className="rise" style={step(3)}>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">12-month ledger</p>
          <ProductLedger />
        </div>
      </Container>
    </section>
  );
}
