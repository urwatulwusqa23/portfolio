import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <section className="section-container py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Skills</h2>
        <span className="mx-auto mt-4 block h-8 w-px bg-accent" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="rounded-xl border border-line bg-bg-card/40 p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
              {group.label}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-bg-soft px-3 py-1 text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
