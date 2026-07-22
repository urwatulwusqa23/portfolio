import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section-container py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Experience</h2>
        <span className="mx-auto mt-4 block h-8 w-px bg-accent" />
      </div>

      <div className="space-y-10">
        {experience.map((job) => (
          <div
            key={job.role + job.org}
            className="rounded-xl border border-line bg-bg-card/40 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-ink sm:text-xl">
                {job.role} <span className="text-muted font-normal">· {job.org}</span>
              </h3>
              <span className="text-sm text-muted">{job.period}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{job.location}</p>

            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-bg-soft px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
