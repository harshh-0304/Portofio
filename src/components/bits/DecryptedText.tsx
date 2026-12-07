"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  text: string;
  className?: string;
  trigger?: "view" | "hover" | "both";
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%";

export default function DecryptedText({ text, className = "", trigger = "view" }: Props) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasPlayedRef = useRef(false);

  const scramble = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timerRef.current) clearInterval(timerRef.current);

    let iteration = 0;
    const step = Math.max(0.45, text.length / 16);

    timerRef.current = setInterval(() => {
      iteration += step;
      const resolved = Math.floor(iteration);
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < resolved) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      if (resolved >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 28);
  }, [text]);

  useEffect(() => {
    if (trigger === "hover") return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          scramble();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [trigger, scramble]);

  const handleMouseEnter = () => {
    if (trigger === "hover" || trigger === "both") scramble();
  };

  return (
    <span ref={ref} onMouseEnter={handleMouseEnter} className={className} aria-label={text}>
      {display}
    </span>
  );
}
