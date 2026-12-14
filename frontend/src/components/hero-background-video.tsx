"use client";

import Image from "next/image";
import { useState } from "react";

interface HeroBackgroundVideoProps {
  videoSrc: string;
  fallbackSrc: string;
  fallbackAlt: string;
}

function optimizeCloudinaryVideo(url: string): string {
  if (url.includes("res.cloudinary.com") && url.includes("/video/upload/")) {
    return url.replace(
      "/video/upload/",
      "/video/upload/f_auto:video,q_auto,w_1280,c_limit/"
    );
  }
  return url;
}

function optimizeCloudinaryPoster(url: string): string {
  if (url.includes("res.cloudinary.com") && url.includes("/image/upload/")) {
    return url.replace(
      "/image/upload/",
      "/image/upload/f_auto,q_auto,w_1280,c_limit/"
    );
  }
  return url;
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
        quality={85}
        className="object-cover opacity-100 animate-hero-slow"
        sizes="100vw"
      />
    );
  }

  return (
    <video
      src={optimizeCloudinaryVideo(videoSrc)}
      poster={optimizeCloudinaryPoster(fallbackSrc)}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      onError={() => setHasError(true)}
      className="absolute inset-0 h-full w-full object-cover opacity-100"
    />
  );
}
