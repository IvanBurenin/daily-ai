import React from "react";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function Phone({
  src,
  alt,
  className = "",
  hidden = false,
}: {
  src: string;
  alt: string;
  className?: string;
  hidden?: boolean;
}) {
  return (
    <div className={`phone ${className}`} aria-hidden={hidden || undefined}>
      <img
        src={asset(src)}
        alt={hidden ? "" : alt}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
