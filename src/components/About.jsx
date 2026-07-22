import { profile } from "../data/content";

const icons = {
  pipeline: (
    <path
      d="M4 6h9a3 3 0 0 1 3 3v0a3 3 0 0 0 3 3h1M4 6l3-3M4 6l3 3M20 12v6h-9a3 3 0 0 0-3 3v0"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  code: (
    <path
      d="m9 8-4 4 4 4m6-8 4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  app: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 18h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
};

export default function About() {
  return (
    <section id="about" className="section-container py-24">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
        <ul className="relative space-y-10 border-l border-line pl-8">
          {profile.services.map((service) => (
            <li key={service.title} className="relative flex items-center gap-4">
              <span className="absolute -left-[2.65rem] h-2 w-2 rounded-full bg-accent" />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-card text-accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  {icons[service.icon]}
                </svg>
              </span>
              <span className="font-medium text-ink">{service.title}</span>
            </li>
          ))}
        </ul>

        <div>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">About me</h2>
          <p className="mt-5 leading-relaxed text-muted">{profile.bio}</p>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
