"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HoverSwapImageProps {
  src: string;
  hoverSrc: string;
  alt: string;
  sizes: string;
  delayMs?: number;
  direction?: "tl-br" | "tr-bl";
  className?: string;
}

/**
 * Displays the primary image and, after hovering the parent card for `delayMs`
 * (default 200ms) while the smoke/mist effect plays, smoothly sweeps in `hoverSrc`
 * diagonally from top-left to bottom-right (or top-right to bottom-left).
 */
export function HoverSwapImage({
  src,
  hoverSrc,
  alt,
  sizes,
  delayMs = 200,
  direction = "tl-br",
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

  const clipClosed =
    direction === "tr-bl"
      ? "polygon(100% 0, 100% 0, 100% 0)"
      : "polygon(0 0, 0 0, 0 0)";
  const clipOpen =
    direction === "tr-bl"
      ? "polygon(100% 0, -100% 0, 100% 200%)"
      : "polygon(0 0, 200% 0, 0 200%)";

  const hiddenTranslate =
    direction === "tr-bl"
      ? "translate(4%, -4%) scale(1.03)"
      : "translate(-4%, -4%) scale(1.03)";

  return (
    <span ref={anchorRef} className="absolute inset-0 block overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`${className} transition-transform duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
      />
      <Image
        src={hoverSrc}
        alt={alt}
        fill
        loading="lazy"
        sizes={sizes}
        style={{
          clipPath: swapped ? clipOpen : clipClosed,
          transform: swapped ? "translate(0, 0) scale(1.03)" : hiddenTranslate,
        }}
        className={`${className} will-change-[clip-path,transform,opacity] transition-[clip-path,transform,opacity] duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          swapped ? "opacity-100" : "opacity-0"
        }`}
      />
    </span>
  );
}
