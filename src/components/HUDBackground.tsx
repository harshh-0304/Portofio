"use client";

import { useEffect, useRef } from "react";

export default function HUDBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    }[] = [];

    const createParticles = (w: number, h: number) =>
      Array.from({ length: 36 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.35 + 0.12,
      }));

    const configureCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        particles = createParticles(width, height);
      }
    };

    let lastTime = 0;
    const interval = 1000 / 30;
    const maxDistSq = 100 * 100;

    const draw = (timestamp: number) => {
      if (width < 1024 || motionQuery.matches) {
        animId = null;
        return;
      }

      animId = requestAnimationFrame(draw);
      if (timestamp - lastTime < interval) return;
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const syncLoop = () => {
      configureCanvas();
      if (width >= 1024 && !motionQuery.matches) {
        if (animId === null) {
          animId = requestAnimationFrame(draw);
        }
      } else {
        if (animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
        ctx.clearRect(0, 0, width, height);
      }
    };

    syncLoop();
    window.addEventListener("resize", syncLoop);
    motionQuery.addEventListener("change", syncLoop);

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener("resize", syncLoop);
      motionQuery.removeEventListener("change", syncLoop);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 hidden lg:block"
        style={{ opacity: 0.65 }}
        aria-hidden="true"
      />

      <div className="fixed inset-0 pointer-events-none z-0 hud-grid" aria-hidden="true" />

      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(3, 10, 14, 0.82) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="fixed top-0 left-0 right-0 h-px pointer-events-none z-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,212,255,0.5) 30%, rgba(0,212,255,0.85) 50%, rgba(0,212,255,0.5) 70%, transparent)",
          boxShadow: "0 0 18px rgba(0, 212, 255, 0.25)",
        }}
        aria-hidden="true"
      />

      <div className="scan-line hidden lg:block" aria-hidden="true" />

      <div className="hidden xl:block fixed top-20 left-5 pointer-events-none z-10" aria-hidden="true">
        <div className="corner-tl w-6 h-6 absolute top-0 left-0 opacity-70" />
        <div className="font-mono text-[11px] text-cyan-400/45 mt-8 ml-1 tracking-widest">
          <div>SYS.ONLINE</div>
          <div className="mt-0.5">NODE.AHMEDABAD</div>
        </div>
      </div>

      <div className="hidden xl:block fixed top-20 right-5 pointer-events-none z-10" aria-hidden="true">
        <div className="corner-tr w-6 h-6 absolute top-0 right-0 opacity-70" />
        <div className="font-mono text-[11px] text-cyan-400/45 mt-8 mr-1 text-right tracking-widest">
          <div>HARSH.OS v2.0</div>
          <div className="mt-0.5">SECURE LINK</div>
        </div>
      </div>

      <div className="hidden xl:block fixed bottom-6 left-5 pointer-events-none z-10" aria-hidden="true">
        <div className="corner-bl w-6 h-6 absolute bottom-0 left-0 opacity-70" />
        <div className="font-mono text-[11px] text-cyan-400/45 mb-8 ml-1 tracking-widest">
          <div>GUJARAT · INDIA</div>
          <div className="mt-0.5 text-green-400/60">AVAILABLE FOR WORK</div>
        </div>
      </div>

      <div className="hidden xl:block fixed bottom-6 right-5 pointer-events-none z-10" aria-hidden="true">
        <div className="corner-br w-6 h-6 absolute bottom-0 right-0 opacity-70" />
        <div className="font-mono text-[11px] text-cyan-400/45 mb-8 mr-1 text-right tracking-widest">
          <div>UTC+05:30</div>
          <div className="mt-0.5">PRESS ⌘K</div>
        </div>
      </div>
    </>
  );
}
