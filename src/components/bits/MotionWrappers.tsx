"use client";

import { ReactNode, useState } from "react";

export function Magnet({
  children,
  strength = 0.22,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) => {
        if (
          window.matchMedia("(pointer: coarse)").matches ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          return;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
        setOffset({ x: Math.max(-7, Math.min(7, x)), y: Math.max(-7, Math.min(7, y)) });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {children}
    </div>
  );
}

export function StarBorder({
  children,
  color = "#00FF88",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex p-px overflow-hidden ${className}`}>
      <span
        className="star-border-beam pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg, transparent 70%, ${color} 90%, transparent 100%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full rounded-[inherit]">{children}</div>
    </div>
  );
}
