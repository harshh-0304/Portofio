"use client";

import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  start: number;
  color: string;
}

export default function ClickSpark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sparks: Spark[] = [];
    let rafId: number | null = null;
    const duration = 360;
    const count = 8;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const render = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i];
        const elapsed = now - spark.start;
        if (elapsed >= duration) {
          sparks.splice(i, 1);
          continue;
        }

        const t = elapsed / duration;
        const ease = 1 - Math.pow(1 - t, 3);
        const radius = 6 + ease * 20;
        const len = (1 - t) * 7;

        ctx.strokeStyle = spark.color;
        ctx.globalAlpha = 1 - t;
        ctx.lineWidth = 1.6;

        for (let k = 0; k < count; k++) {
          const angle = (Math.PI * 2 * k) / count;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          ctx.beginPath();
          ctx.moveTo(spark.x + cos * radius, spark.y + sin * radius);
          ctx.lineTo(spark.x + cos * (radius + len), spark.y + sin * (radius + len));
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      if (sparks.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (motionQuery.matches) return;
      sparks.push({
        x: e.clientX,
        y: e.clientY,
        start: performance.now(),
        color: sparks.length % 2 === 0 ? "#00D4FF" : "#00FF88",
      });
      if (rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[60]"
      aria-hidden="true"
    />
  );
}
