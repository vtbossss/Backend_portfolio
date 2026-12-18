/** Three-step explainer. Order matters, so it is an ordered list. */
export function NumberedSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-px border border-border bg-border sm:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.title} className="bg-bg p-5">
          <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-medium">{s.title}</h3>
          <p className="mt-2 text-sm text-muted text-pretty">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
