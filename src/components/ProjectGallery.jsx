import { useState } from "react";

function ChartIcon() {
  const heights = [55, 85, 40, 70];
  return (
    <div className="flex h-10 items-end gap-1.5">
      {heights.map((h, i) => (
        <span
          key={i}
          className="animate-bar-grow w-2.5 rounded-sm bg-accent"
          style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function PulseIcon() {
  return (
    <svg width="64" height="32" viewBox="0 0 64 32" fill="none">
      <path
        d="M0 16h14l4-10 6 20 5-14 3 8h32"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ekg"
      />
    </svg>
  );
}

function KanbanIcon() {
  return (
    <div className="relative flex gap-2">
      {[0, 1, 2].map((col) => (
        <span key={col} className="h-12 w-6 rounded-md bg-bg-card" />
      ))}
      <span className="animate-kanban absolute left-1 top-1 h-3 w-4 rounded-sm bg-accent" />
    </div>
  );
}

function RouteIcon() {
  return (
    <div className="relative flex w-20 flex-col items-center gap-1">
      <span className="animate-route-bounce text-lg">📍</span>
      <svg width="80" height="10" viewBox="0 0 80 10" fill="none">
        <path
          d="M2 5h76"
          stroke="var(--color-line)"
          strokeWidth="2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function GlowIcon() {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <span className="absolute h-14 w-14 animate-ping rounded-full bg-accent/20" />
      <span
        className="absolute h-10 w-10 animate-ping rounded-full bg-accent/30"
        style={{ animationDelay: "0.3s" }}
      />
      <span className="relative h-4 w-4 rounded-full bg-accent" />
    </div>
  );
}

function DataIcon() {
  return (
    <div className="relative flex h-10 w-20 items-center justify-between">
      <span className="h-8 w-3 rounded-sm bg-bg-card" />
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-flow-dot absolute left-6 h-2 w-2 rounded-full bg-accent"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <span className="h-8 w-3 rounded-sm bg-bg-card" />
    </div>
  );
}

const ICONS = {
  chart: ChartIcon,
  pulse: PulseIcon,
  kanban: KanbanIcon,
  route: RouteIcon,
  glow: GlowIcon,
  data: DataIcon,
};

function ComingSoon({ title, icon }) {
  const initial = title?.trim()?.[0]?.toUpperCase() ?? "•";
  const Icon = ICONS[icon];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden border border-dashed border-line/70 bg-bg-soft/60 text-center">
      <div className="animate-shimmer absolute inset-0" />
      {Icon ? (
        <div className="relative flex h-14 items-center justify-center">
          <Icon />
        </div>
      ) : (
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 text-2xl font-bold text-accent animate-pulse">
          {initial}
        </span>
      )}
      <span className="relative text-xs text-muted">Real preview coming soon</span>
    </div>
  );
}

export default function ProjectGallery({ media, title, icon }) {
  const images = Array.isArray(media) ? media : media ? [media] : [];
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState(() => new Set());

  const visible = images.filter((_, i) => !broken.has(i));
  if (visible.length === 0) return <ComingSoon title={title} icon={icon} />;

  const activeIndex = Math.min(active, visible.length - 1);
  const current = visible[activeIndex];
  const originalIndex = images.indexOf(current);

  const markBroken = () =>
    setBroken((prev) => new Set(prev).add(originalIndex));

  return (
    <div className="flex h-full w-full flex-col gap-3">
      <div className="flex-1 overflow-hidden rounded-lg">
        {current.type === "video" ? (
          <video
            src={current.src}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            onError={markBroken}
          />
        ) : (
          <img
            src={current.src}
            alt={title}
            className="h-full w-full object-cover"
            onError={markBroken}
          />
        )}
      </div>

      {visible.length > 1 && (
        <div className="flex justify-center gap-2">
          {visible.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={`h-1.5 w-6 rounded-full transition-colors ${
                i === activeIndex ? "bg-accent" : "bg-line"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
