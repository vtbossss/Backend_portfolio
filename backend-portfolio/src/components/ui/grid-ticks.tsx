/** "+" marks where a full-width section rule crosses the two page rules. Decorative. */
export function GridTicks() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden sm:block print:hidden">
      <div className="relative mx-auto max-w-5xl">
        <i className="tick -left-[5px] -top-[5px]" />
        <i className="tick -right-[5px] -top-[5px]" />
      </div>
    </div>
  );
}
