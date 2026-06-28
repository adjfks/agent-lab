const runtimeItems = [
  ["Model", "gpt-4.1-mini"],
  ["Tools", "Disabled"],
  ["Memory", "Local only"],
  ["Tracing", "Planned"],
];

export function AgentInspector() {
  return (
    <aside className="space-y-4">
      <section className="rounded-lg border border-border bg-panel p-4">
        <h2 className="text-sm font-semibold">Agent profile</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This panel will become the place for instructions, model parameters, enabled tools,
          memory, and safety settings.
        </p>
      </section>

      <section className="rounded-lg border border-border bg-panel p-4">
        <h2 className="text-sm font-semibold">Runtime map</h2>
        <dl className="mt-3 space-y-3">
          {runtimeItems.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 text-sm">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </aside>
  );
}
