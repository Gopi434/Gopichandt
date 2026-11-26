import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * One overlay primitive for the Contact popup, the Works overlay and its image viewer.
 * - rendered in <body> (portal), fades / slides in and out;
 * - while open the page behind is inert (no focus, no clicks), scroll is locked, Esc closes the TOP-most overlay only;
 * - focus moves inside (to the element marked data-autofocus) and returns to where it was when the overlay closes;
 * - a click on the dim background (the overlay root itself) closes it.
 */
const layers: HTMLElement[] = [];
const EXIT_MS = 320;

function sync() {
  const top = layers[layers.length - 1];
  const root = document.getElementById("root");
  if (root) root.inert = layers.length > 0;
  layers.forEach((l) => { l.inert = l !== top; });
  document.documentElement.classList.toggle("modal-open", layers.length > 0);
}

interface Props { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }

export default function Modal({ open, onClose, label, className = "", children }: Props) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // mount first, then flip `shown` two frames later so the CSS transition runs; on close, unmount after the exit transition
  useEffect(() => {
    if (open) {
      setMounted(true);
      let b = 0;
      const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setShown(true)); });
      return () => { cancelAnimationFrame(a); cancelAnimationFrame(b); };
    }
    setShown(false);
    const t = window.setTimeout(() => setMounted(false), EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const node = el.current;
    if (!open || !mounted || !node) return;
    const before = document.activeElement as HTMLElement | null;
    layers.push(node);
    sync();
    const onKey = (e: KeyboardEvent) => {
      if (layers[layers.length - 1] !== node || e.key !== "Escape") return;
      e.preventDefault();
      closeRef.current();
    };
    addEventListener("keydown", onKey);
    (node.querySelector<HTMLElement>("[data-autofocus]") ?? node).focus({ preventScroll: true });
    return () => {
      removeEventListener("keydown", onKey);
      layers.splice(layers.indexOf(node), 1);
      sync();
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [open, mounted]);

  if (!mounted) return null;
  return createPortal(
    <div
      ref={el}
      className={`modal ${className}${shown && open ? " show" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {children}
    </div>,
    document.body,
  );
}
