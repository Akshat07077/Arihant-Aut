const items = [
  {
    title: "Design tokens first",
    body: "Colors, type, and spacing live in one place so Figma handoff maps cleanly to Tailwind.",
  },
  {
    title: "Route handlers ready",
    body: "Example contact and health endpoints under `app/api`—extend with your database or email provider.",
  },
  {
    title: "App Router native",
    body: "Layouts, streaming, and server components where they help; client islands only when needed.",
  },
];

export function Features() {
  return (
    <section id="platform" className="border-b border-border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Platform built for iteration
          </h2>
          <p className="mt-4 text-lg text-muted">
            Start from this UI shell, then drop in your components from Figma and
            connect each surface to your backend.
          </p>
        </div>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border-subtle bg-card p-8 shadow-sm"
            >
              <h3 className="font-display text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
