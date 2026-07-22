import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="section-container py-24">
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">Projects</h2>
        <span className="mx-auto mt-4 block h-8 w-px bg-accent" />
      </div>

      <div className="space-y-24">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
