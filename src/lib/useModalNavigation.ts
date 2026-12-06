import { useEffect, useRef } from "react";

export function useModalNavigation(
  selectedIndex: number | null,
  total: number,
  setSelectedIndex: React.Dispatch<React.SetStateAction<number | null>>
) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const trigger = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight" && total > 0) {
        e.preventDefault();
        setSelectedIndex((idx) => (idx !== null ? (idx + 1) % total : null));
      } else if (e.key === "ArrowLeft" && total > 0) {
        e.preventDefault();
        setSelectedIndex((idx) => (idx !== null ? (idx - 1 + total) % total : null));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.();
    };
  }, [selectedIndex, total, setSelectedIndex]);

  return { closeButtonRef, triggerRef };
}
