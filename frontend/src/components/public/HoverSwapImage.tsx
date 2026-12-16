"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HoverSwapImageProps {
  src: string;
  hoverSrc: string;
  alt: string;
  sizes: string;
  delayMs?: number;
  className?: string;
}

/**
 * Displays the primary image and, after hovering the parent card for `delayMs`
 * (default 200ms) while the smoke/mist effect plays, smoothly crossfades to
 * `hoverSrc`.
 */
export function HoverSwapImage({
  src,
  hoverSrc,
  alt,
  sizes,
  delayMs = 300,
  className = "object-cover",
}: HoverSwapImageProps) {
  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const cardEl = (el.closest("a, [data-mist-card]") ||
      el.parentElement) as HTMLElement | null;
    if (!cardEl) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const onEnter = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setSwapped(true);
      }, delayMs);
    };

    const onLeave = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      setSwapped(false);
    };

    cardEl.addEventListener("mouseenter", onEnter);
    cardEl.addEventListener("mouseleave", onLeave);
    cardEl.addEventListener("focusin", onEnter);
    cardEl.addEventListener("focusout", onLeave);

    return () => {
      if (timer) clearTimeout(timer);
      cardEl.removeEventListener("mouseenter", onEnter);
      cardEl.removeEventListener("mouseleave", onLeave);
      cardEl.removeEventListener("focusin", onEnter);
      cardEl.removeEventListener("focusout", onLeave);
    };
  }, [delayMs]);

  return (
    <span ref={anchorRef} className="absolute inset-0 block">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`${className} transition-all duration-700 ease-out ${
          swapped ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-105"
        }`}
      />
      <Image
        src={hoverSrc}
        alt={alt}
        fill
        sizes={sizes}
        className={`${className} transition-all duration-700 ease-out ${
          swapped ? "opacity-100 scale-105" : "opacity-0 scale-100"
        }`}
      />
    </span>
  );
}
