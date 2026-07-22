import { useState } from "react";

function Placeholder({ className }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-line/70 bg-bg-soft/60 text-center text-muted ${className}`}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="opacity-60">
        <path
          d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="m4 16 4.5-4.5a2 2 0 0 1 2.8 0L16 16" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="text-xs">Add screenshot or video</span>
    </div>
  );
}

export default function MediaSlot({ media, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (media?.src && !failed) {
    return media.type === "video" ? (
      <video
        src={media.src}
        className={`h-full w-full object-cover ${className}`}
        autoPlay
        muted
        loop
        playsInline
        onError={() => setFailed(true)}
      />
    ) : (
      <img
        src={media.src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
        onError={() => setFailed(true)}
      />
    );
  }

  return <Placeholder className={className} />;
}
