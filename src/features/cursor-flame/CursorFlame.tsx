import { useEffect, useRef } from "react";
import { useFlame } from "./flameContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Vida restante en milisegundos. */
  life: number;
  maxLife: number;
  size: number;
}

const MAX_PARTICLES = 250;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function random(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Estela de llama que sigue al cursor y se aviva con cada clic. Se dibuja en un canvas a pantalla completa.
 * La estela se puede desactivar desde la terminal; el efecto del clic se mantiene.
 */
export default function CursorFlame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { trailEnabled } = useFlame();
  const trailRef = useRef(trailEnabled);

  useEffect(() => {
    trailRef.current = trailEnabled;
  }, [trailEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const particles: Particle[] = [];
    let frameId = 0;
    let lastTime = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const t = p.life / p.maxLife;
        const radius = p.size * (0.3 + 0.7 * t);
        const hue = 225 + 30 * t;
        const lightness = isDark ? 60 + 30 * t : 45 + 15 * t;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        gradient.addColorStop(0, `hsla(${hue}, 100%, ${lightness}%, ${t * 0.7})`);
        gradient.addColorStop(1, `hsla(${hue}, 100%, ${lightness}%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = particles.length > 0 ? requestAnimationFrame(tick) : 0;
    };

    const spawn = (x: number, y: number, count: number, power: number) => {
      for (let i = 0; i < count && particles.length < MAX_PARTICLES; i++) {
        const maxLife = random(350, 650) * power;
        particles.push({
          x: x + random(-3, 3),
          y: y + random(-3, 3),
          vx: random(-0.03, 0.03) * power,
          vy: random(-0.12, -0.05) * power,
          life: maxLife,
          maxLife,
          size: random(6, 10) * power,
        });
      }
      if (frameId === 0) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!trailRef.current || e.pointerType !== "mouse" || reduceMotion.matches) {
        return;
      }
      spawn(e.clientX, e.clientY, 2, 1);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || reduceMotion.matches) return;
      spawn(e.clientX, e.clientY, 30, 1.6);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 size-full"
    />
  );
}
