import { techStack } from "../data/content";

export default function TechMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <div className="overflow-hidden border-y border-line/60 bg-bg-soft/40 py-6">
      <div className="flex w-max animate-marquee gap-16">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="whitespace-nowrap text-lg font-semibold text-muted/50"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
