import ProjectGallery from "./ProjectGallery";

export default function ProjectCard({ project, reversed }) {
  return (
    <div
      className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-2 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div>
        <h3 className="text-xl font-bold text-ink sm:text-2xl">{project.title}</h3>

        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-bg-card px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            View Github
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>

      <div className="aspect-video overflow-hidden rounded-xl border border-line">
        <ProjectGallery media={project.media} title={project.title} icon={project.icon} />
      </div>
    </div>
  );
}
