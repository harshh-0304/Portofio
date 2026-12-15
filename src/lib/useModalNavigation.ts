import { useEffect, useRef } from "react";

export function useModalNavigation(
  selectedIndex: number | null,
  total: number,
  setSelectedIndex: React.Dispatch<React.SetStateAction<number | null>>
) {
  const isOpen = selectedIndex !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (!triggerRef.current && document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    const trigger = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 30);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.();
      triggerRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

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
      } else if (e.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>('[role="dialog"][aria-modal="true"]');
        if (!dialog) return;
        const focusables = dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (!dialog.contains(document.activeElement) || document.activeElement === first)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (!dialog.contains(document.activeElement) || document.activeElement === last)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, total, setSelectedIndex]);

  return { closeButtonRef, triggerRef };
}
