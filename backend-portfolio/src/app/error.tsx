"use client";

import { Container } from "@/components/ui/container";

/** Route-level error boundary. Must be a client component. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-32">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">Error</p>
      <h1 className="text-4xl font-semibold tracking-tight">Something went wrong.</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-10 items-center rounded-md border border-border-strong px-4 text-sm font-medium hover:bg-surface"
      >
        Try again
      </button>
    </Container>
  );
}
