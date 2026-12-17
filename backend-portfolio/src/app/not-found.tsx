import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">404</p>
      <h1 className="text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The link may be old, or the product it pointed to was never published.</p>
      <div className="mt-8 flex gap-3">
        <LinkButton href="/">Home</LinkButton>
        <LinkButton href="/products" variant="secondary">Products</LinkButton>
      </div>
    </Container>
  );
}
