"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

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
  scale?: number;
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
  private emitters: (Required<Omit<SprayOptions, "scale">> & {
    scale?: number;
    t: number;
    carry: number;
  })[] = [];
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
    const scale = e.scale ?? Math.max(this.w, this.h) / 500;
    for (let i = 0; i < n; i++) {
      const cloud = Math.random() < 0.22;
      const a = e.angle + (Math.random() * 2 - 1) * e.spread * (cloud ? 1.3 : 1);
      const speed =
        (cloud ? 120 + Math.random() * 180 : 260 + Math.random() * 420) *
        e.power *
        scale;
      this.particles.push({
        x: e.x + (Math.random() - 0.5) * 3,
        y: e.y + (Math.random() - 0.5) * 3,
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

/**
 * Repo SprayImage transition (from mist.tsx):
 * Sprays a burst of fragrance mist from `origin`, then reveals the next photo
 * through a feathered radial `.mist-reveal` mask. Cycles automatically while
 * visible in the viewport and triggers on pointer hover.
 */
export function SprayImage({
  images,
  alt,
  interval = 6500,
  delay = 0,
  origin = [0.07, 0.14],
  hoverOnly = false,
  className = "",
  imgClassName = "",
}: {
  images: string[];
  alt: string;
  interval?: number;
  delay?: number;
  origin?: [number, number];
  hoverOnly?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const engine = useRef<MistEngine | null>(null);
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [next, setNext] = useState<number | null>(null);
  const busy = useRef(false);
  const lastSpray = useRef(0);
  const reduced = useRef(false);
  const indexRef = useRef(0);
  indexRef.current = index;

  useEffect(() => {
    reduced.current = reducedMotion();
    const c = canvas.current;
    const wEl = wrap.current;
    if (!c || !wEl) return;
    const eng = new MistEngine(c);
    engine.current = eng;
    const ro = new ResizeObserver(() => eng.resize());
    ro.observe(c);
    const io = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.4 }
    );
    io.observe(wEl);
    return () => {
      ro.disconnect();
      io.disconnect();
      eng.stop();
      engine.current = null;
    };
  }, []);

  const spray = () => {
    if (busy.current || images.length < 2 || reduced.current) return;
    const e = engine.current;
    if (!e) return;
    busy.current = true;
    lastSpray.current = performance.now();
    const { w, h } = e.size;
    const ox = origin[0] * w;
    const oy = origin[1] * h;
    const angle = Math.atan2(
      h * 0.75 - oy,
      w * (origin[0] > 0.5 ? 0.1 : 0.9) - ox
    );
    e.spray({ x: ox, y: oy, angle, spread: 0.45, duration: 1100, rate: 300 });
    const target = (indexRef.current + 1) % images.length;
    window.setTimeout(() => setNext(target), 280);
    window.setTimeout(() => {
      setIndex(target);
      setNext(null);
      busy.current = false;
    }, 280 + 2300);
  };

  useEffect(() => {
    if (hoverOnly || !visible || images.length < 2) return;
    const first = window.setTimeout(spray, delay + interval * 0.5);
    const t = window.setInterval(() => {
      if (performance.now() - lastSpray.current > interval * 0.8 && !document.hidden) {
        spray();
      }
    }, interval);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverOnly, visible, interval, delay, images.length]);

  useEffect(() => {
    if (!hoverOnly) return;
    const card = wrap.current?.closest(".group") ?? wrap.current;
    if (!card) return;
    const onEnter = () => {
      if (!busy.current) spray();
    };
    card.addEventListener("pointerenter", onEnter);
    return () => card.removeEventListener("pointerenter", onEnter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverOnly, images.length]);

  const style = {
    "--ox": `${origin[0] * 100}%`,
    "--oy": `${origin[1] * 100}%`,
  } as CSSProperties;

  return (
    <div
      ref={wrap}
      className={`relative overflow-hidden ${className}`}
      style={style}
      onPointerEnter={() => {
        if (!hoverOnly && performance.now() - lastSpray.current > 2800) spray();
      }}
    >
      <img
        src={images[index]}
        alt={alt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
      {next !== null && (
        <img
          src={images[next]}
          alt=""
          aria-hidden
          className={`mist-reveal absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
