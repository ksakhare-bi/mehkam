"use client";

import { useEffect, useRef, useState } from "react";

type SmokeCloud = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  tint: number;
};

const PALETTE = [
  [255, 250, 246],
  [252, 226, 232],
  [255, 236, 212],
] as const;

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

class BottomSmokeEngine {
  private ctx: CanvasRenderingContext2D;
  private clouds: SmokeCloud[] = [];
  private raf = 0;
  private last = 0;
  private carry = 0;
  private emitting = false;
  private w = 0;
  private h = 0;
  private dpr = 1;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
    this.resize();
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.max(1, Math.round(r.width * this.dpr));
    this.canvas.height = Math.max(1, Math.round(r.height * this.dpr));
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setEmitting(active: boolean) {
    const wasEmitting = this.emitting;
    this.emitting = active;
    if (active && !wasEmitting) {
      this.resize();
      this.emitFromBottom(16);
    }
    if (active && !this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  stop() {
    this.emitting = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private emitFromBottom(count: number) {
    if (this.w === 0 || this.h === 0) return;
    const scale = Math.max(this.w, this.h) / 500;
    const power = 0.72;
    const spread = 0.42;

    for (let i = 0; i < count; i++) {
      const a = -Math.PI / 2 + (Math.random() * 2 - 1) * spread;
      const speed = (100 + Math.random() * 140) * power * scale;
      this.clouds.push({
        x: Math.random() * this.w,
        y: this.h - 2,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        age: 0,
        life: 1.6 + Math.random() * 0.9,
        size: (22 + Math.random() * 34) * Math.max(scale, 0.75),
        tint: Math.random() < 0.55 ? 0 : Math.random() < 0.6 ? 1 : 2,
      });
    }
  }

  private frame = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000));
    this.last = now;

    if (this.emitting && !document.hidden) {
      this.carry += 48 * dt;
      const n = Math.floor(this.carry);
      this.carry -= n;
      if (n > 0) this.emitFromBottom(n);
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = "screen";
    const alive: SmokeCloud[] = [];

    for (const p of this.clouds) {
      p.age += dt;
      if (p.age >= p.life) continue;

      const drag = Math.pow(0.35, dt);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const k = p.age / p.life;
      const [r, g, b] = PALETTE[p.tint]!;
      const s = p.size * (0.65 + k * 1.45);
      const a = 0.13 * Math.sin(Math.PI * Math.min(1, k * 1.2));

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
      grad.addColorStop(0, `rgba(${r},${g},${b},${a})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
      ctx.fill();

      alive.push(p);
    }

    this.clouds = alive;
    ctx.globalCompositeOperation = "source-over";

    if (this.emitting || this.clouds.length) {
      this.raf = requestAnimationFrame(this.frame);
    } else {
      this.raf = 0;
      ctx.clearRect(0, 0, this.w, this.h);
    }
  };
}

/**
 * Smoke-only (cloud, no dots) rising evenly from the bottom edge on hover.
 */
export function CardSmokeOverlay({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<BottomSmokeEngine | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const engine = new BottomSmokeEngine(c);
    engineRef.current = engine;
    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(c);

    const cardEl = (c.closest("[data-smoke-card]") ||
      c.parentElement) as HTMLElement | null;
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);

    if (cardEl) {
      cardEl.addEventListener("mouseenter", onEnter);
      cardEl.addEventListener("mouseleave", onLeave);
      cardEl.addEventListener("focusin", onEnter);
      cardEl.addEventListener("focusout", onLeave);
    }

    return () => {
      if (cardEl) {
        cardEl.removeEventListener("mouseenter", onEnter);
        cardEl.removeEventListener("mouseleave", onLeave);
        cardEl.removeEventListener("focusin", onEnter);
        cardEl.removeEventListener("focusout", onLeave);
      }
      ro.disconnect();
      engine.stop();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    engine.setEmitting(hovered && !reducedMotion());
  }, [hovered]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${className}`}
    />
  );
}
