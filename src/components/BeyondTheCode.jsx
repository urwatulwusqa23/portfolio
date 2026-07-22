import { achievements, beyondTheCode, interests } from "../data/content";

export default function BeyondTheCode() {
  return (
    <section className="section-container py-24">
      <div className="mb-14 text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Beyond the Code</h2>
        <span className="mx-auto mt-4 block h-8 w-px bg-accent" />
      </div>

      <p className="mx-auto max-w-3xl text-center leading-relaxed text-muted">
        {beyondTheCode}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {interests.map((interest) => (
          <span
            key={interest.label}
            className="flex items-center gap-2 rounded-full bg-bg-card px-4 py-2 text-sm text-ink"
          >
            <span>{interest.icon}</span>
            {interest.label}
          </span>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {achievements.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-line bg-bg-card/40 p-5"
          >
            <h3 className="font-semibold text-ink">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
