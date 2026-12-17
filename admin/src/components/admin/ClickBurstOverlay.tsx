"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  age: number;
  life: number;
  color: readonly [number, number, number];
}

interface Ripple {
  x: number;
  y: number;
  age: number;
  life: number;
  maxRadius: number;
}

const PINK_PALETTE: readonly (readonly [number, number, number])[] = [
  [249, 168, 212], // soft blush pink
  [244, 114, 182], // rose pink
  [236, 72, 153],  // vibrant pink
  [190, 75, 120],  // deep petal rose
  [253, 213, 232], // pearl pink
];

const MAX_DOTS = 180;

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Full-viewport pointer-events-none canvas that renders a pinkish ripple
 * and multi-sized dispersing pink dots wherever the user clicks or taps.
 */
export function ClickBurstOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let dots: Dot[] = [];
    let ripples: Ripple[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      ctx.clearRect(0, 0, width, height);

      const aliveRipples: Ripple[] = [];
      for (const r of ripples) {
        r.age += dt;
        if (r.age >= r.life) continue;
        const k = Math.max(0, Math.min(1, r.age / r.life));
        const ease = 1 - Math.pow(1 - k, 3);
        const radius = Math.max(1, 6 + ease * r.maxRadius);
        const alpha = (1 - k) * 0.42;

        const grad = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, radius);
        grad.addColorStop(0, `rgba(244, 114, 182, ${alpha * 0.55})`);
        grad.addColorStop(0.65, `rgba(249, 168, 212, ${alpha * 0.28})`);
        grad.addColorStop(1, "rgba(249, 168, 212, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(236, 72, 153, ${alpha * 0.85})`;
        ctx.lineWidth = 1.4 * (1 - k * 0.5);
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        aliveRipples.push(r);
      }
      ripples = aliveRipples;

      const aliveDots: Dot[] = [];
      const drag = Math.pow(0.08, dt);
      for (const d of dots) {
        d.age += dt;
        if (d.age >= d.life) continue;
        d.vx *= drag;
        d.vy *= drag;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        const k = d.age / d.life;
        const alpha = (1 - k) * 0.92;
        const r = Math.max(0.4, d.radius * (1 - k * 0.35));
        const [cr, cg, cb] = d.color;

        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();

        aliveDots.push(d);
      }
      dots = aliveDots;

      if (dots.length > 0 || ripples.length > 0) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const spawnBurst = (x: number, y: number) => {
      if (reducedMotion()) return;
      if (width === 0 || height === 0) resize();

      ripples.push({
        x,
        y,
        age: 0,
        life: 0.42,
        maxRadius: 38,
      });

      const count = 16;
      for (let i = 0; i < count; i++) {
        if (dots.length >= MAX_DOTS) break;
        const angle =
          (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.42;
        const speed = 75 + Math.random() * 175;
        const radius =
          i % 3 === 0
            ? 3.0 + Math.random() * 1.8
            : i % 3 === 1
              ? 1.9 + Math.random() * 1.1
              : 1.1 + Math.random() * 0.8;

        dots.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius,
          age: 0,
          life: 0.45 + Math.random() * 0.3,
          color: PINK_PALETTE[Math.floor(Math.random() * PINK_PALETTE.length)]!,
        });
      }

      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      spawnBurst(e.clientX, e.clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
    />
  );
}
