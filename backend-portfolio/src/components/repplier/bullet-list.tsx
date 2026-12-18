/** Plain bulleted list used in the Repplier explainer sections. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-muted marker:text-faint">
      {items.map((i) => <li key={i} className="text-pretty">{i}</li>)}
    </ul>
  );
}
