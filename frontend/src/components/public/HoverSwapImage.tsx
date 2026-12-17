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
  mode?: "diagonal" | "repo";
  autoCycle?: boolean;
  cycleIntervalMs?: number;
  staggerMs?: number;
  className?: string;
}

/**
 * Displays `src` and transitions to `hoverSrc` on hover (after `delayMs`) and,
 * when `autoCycle` is enabled, automatically cycles between `src` and `hoverSrc`
 * once the card enters the viewport (`IntersectionObserver`).
 *
 * Supports `"repo"` mode (1400ms ease-in-out opacity + 1.06->1.0 scale crossfade
 * from moments.tsx) and `"diagonal"` mode (clip-path + diagonal slide).
 */
export function HoverSwapImage({
  src,
  hoverSrc,
  alt,
  sizes,
  delayMs = 200,
  direction = "tl-br",
  mode = "diagonal",
  autoCycle = false,
  cycleIntervalMs = 3000,
  staggerMs = 0,
  className = "object-cover",
}: HoverSwapImageProps) {
  const anchorRef = useRef<HTMLSpanElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [hoverReady, setHoverReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [cycleOn, setCycleOn] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const cardEl = (el.closest("a, [data-mist-card]") ||
      el.parentElement) as HTMLElement | null;
    if (!cardEl) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const onEnter = () => {
      setHovered(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setHoverReady(true);
      }, delayMs);
    };

    const onLeave = () => {
      setHovered(false);
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      setHoverReady(false);
    };

    cardEl.addEventListener("mouseenter", onEnter);
    cardEl.addEventListener("mouseleave", onLeave);
    cardEl.addEventListener("focusin", onEnter);
    cardEl.addEventListener("focusout", onLeave);

    const io = autoCycle
      ? new IntersectionObserver(
          ([entry]) => setInView(Boolean(entry?.isIntersecting)),
          { threshold: 0.25 }
        )
      : null;
    if (io) io.observe(cardEl);

    return () => {
      if (timer) clearTimeout(timer);
      io?.disconnect();
      cardEl.removeEventListener("mouseenter", onEnter);
      cardEl.removeEventListener("mouseleave", onLeave);
      cardEl.removeEventListener("focusin", onEnter);
      cardEl.removeEventListener("focusout", onLeave);
    };
  }, [delayMs, autoCycle]);

  const [autoDone, setAutoDone] = useState(false);

  useEffect(() => {
    if (!autoCycle || !inView || autoDone) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const showTimer = window.setTimeout(() => setCycleOn(true), 600 + staggerMs);
    const revertTimer = window.setTimeout(() => {
      setCycleOn(false);
      setAutoDone(true);
    }, 2600 + staggerMs);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(revertTimer);
    };
  }, [autoCycle, inView, autoDone, staggerMs]);

  const swapped = hovered ? hoverReady : autoCycle ? cycleOn : false;

  if (mode === "repo") {
    return (
      <span ref={anchorRef} className="absolute inset-0 block overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          style={{ transitionDelay: !swapped ? `${staggerMs}ms` : "0ms" }}
          className={`${className} transition-[opacity,transform] duration-[1400ms] ease-in-out group-hover:scale-110 ${
            !swapped ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
          }`}
        />
        <Image
          src={hoverSrc}
          alt={alt}
          fill
          loading="lazy"
          sizes={sizes}
          style={{ transitionDelay: swapped ? `${staggerMs}ms` : "0ms" }}
          className={`${className} transition-[opacity,transform] duration-[1400ms] ease-in-out group-hover:scale-110 ${
            swapped ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
          }`}
        />
      </span>
    );
  }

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
