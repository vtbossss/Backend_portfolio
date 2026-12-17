/** Two page-height vertical rules at the container edges. Decorative; hidden on small screens. */
export function GridRules() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden sm:block print:hidden">
      <div className="mx-auto h-full max-w-5xl border-x border-border" />
    </div>
  );
}
