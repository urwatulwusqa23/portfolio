import { profile } from "../data/content";
import MediaSlot from "./MediaSlot";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />

      <div className="section-container grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-lg text-ink">
            {profile.greeting}
            <span className="h-2 w-2 rounded-full bg-accent" />
          </p>
          <p className="mt-1 text-2xl text-muted">
            I'm <span className="text-ink">{profile.name}</span>
          </p>

          <h1 className="mt-4 flex items-center gap-4 text-4xl font-bold text-ink sm:text-5xl">
            <span className="hidden h-px w-10 bg-accent sm:inline-block" />
            {profile.role}
          </h1>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={profile.ctaPrimary.href}
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-transform hover:-translate-y-0.5"
            >
              {profile.ctaPrimary.label}
            </a>
            <a
              href={profile.ctaSecondary.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {profile.ctaSecondary.label}
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-full border-2 border-accent/40" />
          <div className="absolute inset-6 overflow-hidden rounded-full ring-4 ring-bg">
            <MediaSlot media={profile.heroImage} alt={profile.name} />
          </div>
        </div>
      </div>
    </section>
  );
}
