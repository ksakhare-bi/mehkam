"use client";

import Image from "next/image";
import { useState } from "react";

interface HeroBackgroundVideoProps {
  videoSrc: string;
  fallbackSrc: string;
  fallbackAlt: string;
}

/**
 * Renders the hero background video cleanly without an underlying image bleeding through.
 * Falls back to the static hero Image only if the video fails to load or cannot be displayed.
 */
export function HeroBackgroundVideo({
  videoSrc,
  fallbackSrc,
  fallbackAlt,
}: HeroBackgroundVideoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <Image
        src={fallbackSrc}
        alt={fallbackAlt}
        fill
        priority
        className="object-cover opacity-100 animate-hero-slow"
        sizes="(min-width: 1024px) 80vw, 100vw"
      />
    );
  }

  return (
    <video
      src={videoSrc}
      poster={fallbackSrc}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onError={() => setHasError(true)}
      className="absolute inset-0 h-full w-full object-cover opacity-100"
    />
  );
}
