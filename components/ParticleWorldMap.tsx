"use client";

import { useEffect, useRef } from "react";
import { sampleLandPoints, cityHubs, usaTarget } from "@/lib/worldMap";

type Particle = {
  x0: number;
  y0: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  // 0..1 — затухание интенсивности
  glow: number;
  // is city hub
  hub: boolean;
};

type Arc = {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  t: number; // 0..1 progress
  speed: number;
  hue: number;
};

const projection = (
  lng: number,
  lat: number,
  W: number,
  H: number
): [number, number] => {
  // equirectangular, центрируем по карте мира
  const x = ((lng + 180) / 360) * W;
  const y = ((90 - lat) / 180) * H;
  return [x, y];
};

export default function ParticleWorldMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let arcs: Arc[] = [];
    let W = 0;
    let H = 0;

    // Курсор в координатах canvas
    const mouse = { x: -9999, y: -9999, active: false };

    const layout = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      rebuildParticles();
    };

    const rebuildParticles = () => {
      // подгоняем размер сетки под ширину контейнера: чем шире — тем плотнее
      const step = W < 640 ? 2.6 : W < 1024 ? 2.0 : 1.6;
      const samples = sampleLandPoints(step);

      // карта мира в проекции масштабируется так, чтобы вписаться в контейнер
      const mapW = W * 0.92;
      const mapH = mapW / 2; // 2:1 equirectangular
      const offX = (W - mapW) / 2;
      const offY = (H - mapH) / 2;

      particles = samples.map(({ lng, lat }) => {
        const [px, py] = projection(lng, lat, mapW, mapH);
        const x0 = offX + px;
        const y0 = offY + py;
        return {
          x0,
          y0,
          x: x0,
          y: y0,
          vx: 0,
          vy: 0,
          r: 1.0 + Math.random() * 0.6,
          glow: 0.55 + Math.random() * 0.45,
          hub: false,
        };
      });

      // Добавляем хабы городов как отдельные крупные точки
      cityHubs.forEach((c) => {
        const [px, py] = projection(c.lng, c.lat, mapW, mapH);
        particles.push({
          x0: offX + px,
          y0: offY + py,
          x: offX + px,
          y: offY + py,
          vx: 0,
          vy: 0,
          r: 2.2,
          glow: 1,
          hub: true,
        });
      });
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = t.clientX - rect.left;
      mouse.y = t.clientY - rect.top;
      mouse.active = true;
    };

    const spawnArc = () => {
      // случайно из cityHubs → usaTarget
      const from = cityHubs[Math.floor(Math.random() * cityHubs.length)];
      const mapW = W * 0.92;
      const mapH = mapW / 2;
      const offX = (W - mapW) / 2;
      const offY = (H - mapH) / 2;
      const [fx, fy] = projection(from.lng, from.lat, mapW, mapH);
      const [tx, ty] = projection(usaTarget.lng, usaTarget.lat, mapW, mapH);
      arcs.push({
        fromX: offX + fx,
        fromY: offY + fy,
        toX: offX + tx,
        toY: offY + ty,
        t: 0,
        speed: 0.0035 + Math.random() * 0.003,
        hue: 215 + Math.random() * 20, // спарк-синий
      });
      if (arcs.length > 4) arcs.shift();
    };

    let lastArcAt = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(40, now - lastTime);
      lastTime = now;

      // Эпизодически добавляем дугу
      if (now - lastArcAt > 1700) {
        spawnArc();
        lastArcAt = now;
      }

      // фон: лёгкая «дымка» через clearRect
      ctx.clearRect(0, 0, W, H);

      // мягкая виньетка снизу — рисуем градиент-плашку (опционально, можно отключить)
      // ничего не рисуем чтобы пропускать фон страницы

      const repulseRadius = 130;
      const repulseRadius2 = repulseRadius * repulseRadius;

      // Обновление частиц
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (mouse.active && d2 < repulseRadius2) {
          const d = Math.sqrt(d2) + 0.001;
          const force = (1 - d / repulseRadius) * 1.5;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
        // пружина обратно к origin
        p.vx += (p.x0 - p.x) * 0.018;
        p.vy += (p.y0 - p.y) * 0.018;
        // демпфирование
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;
      }

      // Рисуем дуги под точками
      for (let i = arcs.length - 1; i >= 0; i--) {
        const a = arcs[i];
        a.t += a.speed * (dt / 16);
        if (a.t > 1.15) {
          arcs.splice(i, 1);
          continue;
        }
        const t = Math.min(1, a.t);
        // bezier control points — выгибаем дугу вверх
        const mx = (a.fromX + a.toX) / 2;
        const my = (a.fromY + a.toY) / 2 - Math.abs(a.toX - a.fromX) * 0.22 - 30;

        const grad = ctx.createLinearGradient(a.fromX, a.fromY, a.toX, a.toY);
        grad.addColorStop(0, `hsla(${a.hue}, 100%, 70%, 0)`);
        grad.addColorStop(Math.max(0, t - 0.25), `hsla(${a.hue}, 100%, 70%, 0)`);
        grad.addColorStop(t, `hsla(${a.hue}, 100%, 78%, 0.95)`);
        grad.addColorStop(Math.min(1, t + 0.001), `hsla(${a.hue}, 100%, 70%, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(a.fromX, a.fromY);
        ctx.quadraticCurveTo(mx, my, a.toX, a.toY);
        ctx.stroke();

        // движущаяся точка-«самолёт» в позиции t
        // позиция на bezier
        const u = 1 - t;
        const bx = u * u * a.fromX + 2 * u * t * mx + t * t * a.toX;
        const by = u * u * a.fromY + 2 * u * t * my + t * t * a.toY;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${a.hue}, 100%, 90%, ${Math.max(0, 1 - Math.abs(t - 0.5) * 2)})`;
        ctx.arc(bx, by, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Рисуем точки суши
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        const proximity = mouse.active
          ? Math.max(0, 1 - d2 / (repulseRadius2 * 2.2))
          : 0;
        // base alpha + повышение около курсора
        const a = Math.min(1, p.glow * (0.55 + proximity * 0.7));

        if (p.hub) {
          // светящийся хаб
          const r = 3.4 + proximity * 4;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
          grad.addColorStop(0, `rgba(230, 240, 255, ${0.9})`);
          grad.addColorStop(0.4, `rgba(120, 165, 255, ${0.45})`);
          grad.addColorStop(1, `rgba(58, 108, 255, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = `rgba(230,240,255, ${0.95})`;
          ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        // обычная точка-суша: цвет ближе к курсору — белее, дальше — голубоватый
        const r2 = 165 + Math.round(60 * proximity);
        const g2 = 196 + Math.round(50 * proximity);
        const b2 = 255;
        ctx.fillStyle = `rgba(${r2}, ${g2}, ${b2}, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + proximity * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    layout();
    window.addEventListener("resize", layout);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchmove", onTouch, { passive: true });
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-0 select-none"
      aria-hidden
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
