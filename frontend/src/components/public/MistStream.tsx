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

type SprayOptions = {
  x: number;
  y: number;
  angle: number;
  spread?: number;
  duration?: number;
  rate?: number;
  power?: number;
};

const PALETTE = [
  [255, 250, 246],
  [252, 222, 230],
  [255, 232, 204],
] as const;

function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

class MistEngine {
  private ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private emitters: (Required<SprayOptions> & { t: number; carry: number })[] = [];
  private raf = 0;
  private last = 0;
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

  get size() {
    return { w: this.w, h: this.h };
  }

  spray(o: SprayOptions) {
    this.emitters.push({
      spread: 0.35,
      duration: 650,
      rate: 260,
      power: 1,
      ...o,
      t: 0,
      carry: 0,
    });
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private emit(e: (typeof this.emitters)[number], n: number) {
    const scale = Math.max(this.w, this.h) / 500;
    for (let i = 0; i < n; i++) {
      const cloud = Math.random() < 0.22;
      const a = e.angle + (Math.random() * 2 - 1) * e.spread * (cloud ? 1.3 : 1);
      const speed =
        (cloud ? 120 + Math.random() * 180 : 260 + Math.random() * 420) *
        e.power *
        scale;
      this.particles.push({
        x: e.x + (Math.random() - 0.5) * 1.5,
        y: e.y + (Math.random() - 0.5) * 1.5,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        age: 0,
        life: cloud ? 1.4 + Math.random() * 1.2 : 0.8 + Math.random() * 0.9,
        size: cloud
          ? (18 + Math.random() * 40) * Math.max(scale, 0.45)
          : (0.6 + Math.random() * 1.8) * Math.min(Math.max(scale, 0.9), 1.6),
        cloud,
        tint: Math.random() < 0.55 ? 0 : Math.random() < 0.6 ? 1 : 2,
      });
    }
  }

  private frame = (now: number) => {
    const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000));
    this.last = now;

    for (const e of this.emitters) {
      e.t += dt * 1000;
      const ramp =
        Math.min(1, e.t / 120) *
        (1 - Math.max(0, (e.t - e.duration * 0.7) / (e.duration * 0.3)));
      e.carry += e.rate * dt * Math.max(0, ramp);
      const n = Math.floor(e.carry);
      e.carry -= n;
      this.emit(e, n);
    }
    this.emitters = this.emitters.filter((e) => e.t < e.duration);

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.globalCompositeOperation = "screen";
    const alive: Particle[] = [];
    for (const p of this.particles) {
      p.age += dt;
      if (p.age >= p.life) continue;
      const drag = Math.pow(p.cloud ? 0.35 : 0.12, dt);
      p.vx *= drag;
      p.vy = p.vy * drag + (p.cloud ? -6 : 18) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const k = p.age / p.life;
      const [r, g, b] = PALETTE[p.tint]!;
      if (p.cloud) {
        const s = p.size * (0.6 + k * 1.6);
        const a = 0.22 * Math.sin(Math.PI * Math.min(1, k * 1.2));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, s);
        grad.addColorStop(0, `rgba(${r},${g},${b},${a})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const a = 0.9 * (1 - k) * Math.min(1, p.age * 12);
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      alive.push(p);
    }
    this.particles = alive;
    ctx.globalCompositeOperation = "source-over";

    if (this.particles.length || this.emitters.length) {
      this.raf = requestAnimationFrame(this.frame);
    } else {
      this.raf = 0;
      ctx.clearRect(0, 0, this.w, this.h);
    }
  };
}

/** A gentle, continuous mist spray locked to a nozzle in an object-cover image. */
export function MistStream({
  origin,
  angle,
  spread = 0.24,
  power = 1,
  delay = 0,
  onHoverOnly = false,
  maxHoverMs,
  autoCycle = false,
  cycleIntervalMs = 3000,
  staggerMs = 0,
  imageSize,
  objectPosition = [0.5, 0.5],
  className = "",
}: {
  origin: [number, number];
  angle: number;
  spread?: number;
  power?: number;
  delay?: number;
  onHoverOnly?: boolean;
  maxHoverMs?: number;
  autoCycle?: boolean;
  cycleIntervalMs?: number;
  staggerMs?: number;
  imageSize?: [number, number];
  objectPosition?: [number, number];
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<MistEngine | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const engine = new MistEngine(c);
    engineRef.current = engine;
    const ro = new ResizeObserver(() => engine.resize());
    ro.observe(c);
    const io = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    );
    io.observe(c);

    const cardEl = onHoverOnly
      ? ((c.closest("a, [data-mist-card]") || c.parentElement) as HTMLElement | null)
      : null;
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
      io.disconnect();
      engine.stop();
      engineRef.current = null;
    };
  }, [onHoverOnly]);

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    if (onHoverOnly && !autoCycle && !hovered) return;
    const puff = () => {
      const e = engineRef.current;
      if (!e || document.hidden) return;
      const { w, h } = e.size;
      let sx = origin[0] * w;
      let sy = origin[1] * h;
      if (imageSize && w > 0 && h > 0) {
        const [imgW, imgH] = imageSize;
        const scale = Math.max(w / imgW, h / imgH);
        const rw = imgW * scale;
        const rh = imgH * scale;
        const ox = (w - rw) * objectPosition[0];
        const oy = (h - rh) * objectPosition[1];
        sx = ox + origin[0] * rw;
        sy = oy + origin[1] * rh;
      }
      e.spray({
        x: sx,
        y: sy,
        angle,
        spread,
        duration: 1400,
        rate: 150,
        power,
      });
    };
    if (hovered) {
      puff();
      const timer = window.setInterval(puff, 950);
      const stopTimer = maxHoverMs
        ? window.setTimeout(() => window.clearInterval(timer), maxHoverMs)
        : 0;
      return () => {
        window.clearInterval(timer);
        if (stopTimer) window.clearTimeout(stopTimer);
      };
    }
    if (autoCycle) {
      let timer = 0;
      const first = window.setTimeout(() => {
        puff();
        timer = window.setInterval(puff, cycleIntervalMs);
      }, 600 + staggerMs);
      return () => {
        window.clearTimeout(first);
        window.clearInterval(timer);
      };
    }
    let timer = 0;
    const first = window.setTimeout(() => {
      puff();
      timer = window.setInterval(puff, 2600);
    }, delay);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [visible, hovered, onHoverOnly, maxHoverMs, autoCycle, cycleIntervalMs, staggerMs, origin, angle, spread, power, delay, imageSize, objectPosition]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
