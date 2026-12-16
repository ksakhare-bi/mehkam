"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  cloud: boolean;
  tint: number;
};

const PALETTE = [
  [255, 250, 246],
  [252, 226, 232],
  [255, 236, 212],
] as const;

const FOUR_EDGES: ReadonlyArray<{
  side: "top" | "bottom" | "left" | "right";
  angle: number;
}> = [
  { side: "top", angle: Math.PI / 2 },
  { side: "bottom", angle: -Math.PI / 2 },
  { side: "left", angle: 0 },
  { side: "right", angle: Math.PI },
];

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

class FourCornerMistEngine {
  private ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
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
      this.emitFromBorders(12);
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

  private emitFromBorders(countPerCycle: number) {
    if (this.w === 0 || this.h === 0) return;
    const scale = Math.max(this.w, this.h) / 500;
    const power = 0.52;
    const spread = 0.4;

    for (let i = 0; i < countPerCycle; i++) {
      for (const edge of FOUR_EDGES) {
        if (this.particles.length >= 360) return;
        const cloud = Math.random() < 0.26;
        const a = edge.angle + (Math.random() * 2 - 1) * spread * (cloud ? 1.25 : 1);
        const speed =
          (cloud ? 105 + Math.random() * 145 : 220 + Math.random() * 340) *
          power *
          scale;

        let x = 0;
        let y = 0;
        if (edge.side === "top") {
          x = Math.random() * this.w;
          y = 2;
        } else if (edge.side === "bottom") {
          x = Math.random() * this.w;
          y = this.h - 2;
        } else if (edge.side === "left") {
          x = 2;
          y = Math.random() * this.h;
        } else {
          x = this.w - 2;
          y = Math.random() * this.h;
        }

        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          age: 0,
          life: cloud ? 1.45 + Math.random() * 0.75 : 0.95 + Math.random() * 0.6,
          size: cloud
            ? (18 + Math.random() * 28) * Math.max(scale, 0.5)
            : (0.65 + Math.random() * 0.9) * Math.min(Math.max(scale, 0.85), 1.2),
          cloud,
          tint: Math.random() < 0.55 ? 0 : Math.random() < 0.6 ? 1 : 2,
        });
      }
    }
  }

  private frame = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000));
    this.last = now;

    if (this.emitting && !document.hidden) {
      // Rich fog, smoke & dotted mist emission from all 4 borders (~75 particles/sec per edge)
      this.carry += 75 * dt;
      const n = Math.floor(this.carry);
      this.carry -= n;
      if (n > 0) this.emitFromBorders(n);
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = "screen";
    const alive: Particle[] = [];

    for (const p of this.particles) {
      p.age += dt;
      if (p.age >= p.life) continue;
      const drag = Math.pow(p.cloud ? 0.35 : 0.12, dt);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const k = p.age / p.life;
      const [r, g, b] = PALETTE[p.tint]!;

      if (p.cloud) {
        const s = p.size * (0.65 + k * 1.5);
        const a = 0.11 * Math.sin(Math.PI * Math.min(1, k * 1.2));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
        grad.addColorStop(0, `rgba(${r},${g},${b},${a})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const a = 0.88 * (1 - k) * Math.min(1, p.age * 12);
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      alive.push(p);
    }

    this.particles = alive;
    ctx.globalCompositeOperation = "source-over";

    if (this.emitting || this.particles.length) {
      this.raf = requestAnimationFrame(this.frame);
    } else {
      this.raf = 0;
      ctx.clearRect(0, 0, this.w, this.h);
    }
  };
}

/**
 * Gentle, low-density mist spray emitted from all four corners when the card is hovered.
 */
export function CardMistOverlay({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<FourCornerMistEngine | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const engine = new FourCornerMistEngine(c);
    engineRef.current = engine;
    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(c);

    const cardEl = (c.closest("a, [data-mist-card]") ||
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
