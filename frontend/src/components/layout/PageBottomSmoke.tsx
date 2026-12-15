"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

interface SmokeWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  tint: number;
}

const SMOKE_PALETTE: readonly (readonly [number, number, number])[] = [
  [255, 248, 242],
  [244, 212, 222],
  [255, 236, 216],
];

const MAX_WISPS = 48;

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Ambient subtle smoke rising gently from the bottom edge of the viewport
 * on all public subpages (excluded on the home page `/`).
 */
export function PageBottomSmoke() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const enabled = pathname !== "/";

  useEffect(() => {
    if (!enabled || reducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let carry = 0;
    let wisps: SmokeWisp[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (count: number) => {
      if (width === 0 || height === 0) return;
      for (let i = 0; i < count; i++) {
        if (wisps.length >= MAX_WISPS) break;
        wisps.push({
          x: Math.random() * width,
          y: height + 10,
          vx: (Math.random() - 0.5) * 18,
          vy: -(28 + Math.random() * 34),
          age: 0,
          life: 2.6 + Math.random() * 1.4,
          size: 46 + Math.random() * 54,
          tint: Math.floor(Math.random() * SMOKE_PALETTE.length),
        });
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!document.hidden) {
        carry += 9 * dt;
        const n = Math.floor(carry);
        carry -= n;
        if (n > 0) spawn(n);
      }

      ctx.clearRect(0, 0, width, height);
      const alive: SmokeWisp[] = [];
      const drag = Math.pow(0.7, dt);

      for (const w of wisps) {
        w.age += dt;
        if (w.age >= w.life) continue;
        w.vx *= drag;
        w.x += w.vx * dt;
        w.y += w.vy * dt;

        const k = w.age / w.life;
        const s = w.size * (0.75 + k * 1.25);
        const alpha = 0.11 * Math.sin(Math.PI * Math.min(1, k));
        const [r, g, b] = SMOKE_PALETTE[w.tint]!;

        const grad = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, s);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${alpha * 0.45})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, s, 0, Math.PI * 2);
        ctx.fill();

        alive.push(w);
      }

      wisps = alive;
      raf = requestAnimationFrame(frame);
    };

    resize();
    spawn(10);
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[25] h-44 sm:h-56 w-full"
    />
  );
}
