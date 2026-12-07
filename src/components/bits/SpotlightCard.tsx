"use client";

import { HTMLAttributes, useState } from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(0, 212, 255, 0.16)",
  onMouseMove,
  onMouseLeave,
  ...rest
}: Props) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        setPos((prev) => ({ ...prev, active: false }));
        onMouseLeave?.(e);
      }}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(260px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
