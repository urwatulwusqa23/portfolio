import { leadership } from "../data/content";

export default function Leadership() {
  return (
    <section className="section-container py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Leadership & Activities</h2>
        <span className="mx-auto mt-4 block h-8 w-px bg-accent" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {leadership.map((role) => (
          <div
            key={role.role}
            className="rounded-xl border border-line bg-bg-card/40 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-ink">{role.role}</h3>
              <span className="text-sm text-muted">{role.period}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{role.org}</p>

            <ul className="mt-4 space-y-2">
              {role.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
