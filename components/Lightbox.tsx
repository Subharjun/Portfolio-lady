"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ImageAsset } from "@/lib/images";

interface LightboxItem {
  asset: ImageAsset;
  alt: string;
  caption?: string;
}

interface LightboxContextValue {
  open: (item: LightboxItem) => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used within <LightboxProvider>");
  return ctx;
}

const MIN_SCALE = 1;
const MAX_SCALE = 6;

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<LightboxItem | null>(null);

  const open = useCallback((next: LightboxItem) => setItem(next), []);
  const close = useCallback(() => setItem(null), []);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {item && <LightboxOverlay item={item} onClose={close} />}
    </LightboxContext.Provider>
  );
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function LightboxOverlay({
  item,
  onClose,
}: {
  item: LightboxItem;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ scale: 1, x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ dist: number; scale: number } | null>(null);
  const [scale, setScale] = useState(1); // mirror for UI + cursor

  const apply = useCallback(() => {
    const el = imgRef.current;
    if (!el) return;
    const { scale: s, x, y } = stateRef.current;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
  }, []);

  const setTransform = useCallback(
    (s: number, x: number, y: number) => {
      stateRef.current = { scale: s, x, y };
      apply();
      setScale(s);
    },
    [apply]
  );

  const reset = useCallback(() => setTransform(1, 0, 0), [setTransform]);

  const zoomTo = useCallback(
    (targetScale: number, cx?: number, cy?: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const originX = cx ?? rect.width / 2;
      const originY = cy ?? rect.height / 2;
      const { scale: s, x, y } = stateRef.current;
      const next = clamp(targetScale, MIN_SCALE, MAX_SCALE);
      // keep the point under the cursor stable
      const dx = originX - rect.width / 2;
      const dy = originY - rect.height / 2;
      const ratio = next / s;
      let nx = dx - (dx - x) * ratio;
      let ny = dy - (dy - y) * ratio;
      if (next === 1) {
        nx = 0;
        ny = 0;
      }
      setTransform(next, nx, ny);
    },
    [setTransform]
  );

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") zoomTo(stateRef.current.scale + 0.75);
      else if (e.key === "-" || e.key === "_")
        zoomTo(stateRef.current.scale - 0.75);
      else if (e.key === "0") reset();
      else if (stateRef.current.scale > 1) {
        const step = 60;
        const { scale: s, x, y } = stateRef.current;
        if (e.key === "ArrowLeft") setTransform(s, x + step, y);
        else if (e.key === "ArrowRight") setTransform(s, x - step, y);
        else if (e.key === "ArrowUp") setTransform(s, x, y + step);
        else if (e.key === "ArrowDown") setTransform(s, x, y - step);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, reset, setTransform, zoomTo]);

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const delta = -e.deltaY * 0.0022;
    const factor = Math.exp(delta);
    zoomTo(
      stateRef.current.scale * factor,
      e.clientX - rect.left,
      e.clientY - rect.top
    );
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const pts = [...pointers.current.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchRef.current = { dist, scale: stateRef.current.scale };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    const prev = pointers.current.get(e.pointerId)!;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && pinchRef.current) {
      const pts = [...pointers.current.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const el = containerRef.current!;
      const rect = el.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2 - rect.left;
      const midY = (pts[0].y + pts[1].y) / 2 - rect.top;
      zoomTo(
        (pinchRef.current.scale * dist) / pinchRef.current.dist,
        midX,
        midY
      );
      return;
    }

    if (pointers.current.size === 1 && stateRef.current.scale > 1) {
      const { scale: s, x, y } = stateRef.current;
      setTransform(s, x + (e.clientX - prev.x), y + (e.clientY - prev.y));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchRef.current = null;
  };

  const zoomed = scale > 1.01;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-paper/80 md:px-6">
        <p className="max-w-[70ch] truncate text-xs tracking-wide text-paper/60">
          {item.caption ?? item.alt}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => zoomTo(stateRef.current.scale - 0.75)}
            className="h-9 w-9 border border-paper/25 text-lg leading-none transition-colors hover:bg-paper/10"
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => zoomTo(stateRef.current.scale + 0.75)}
            className="h-9 w-9 border border-paper/25 text-lg leading-none transition-colors hover:bg-paper/10"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            onClick={reset}
            className="h-9 px-3 border border-paper/25 text-[0.7rem] uppercase tracking-widest transition-colors hover:bg-paper/10"
            aria-label="Reset zoom"
          >
            Fit
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 h-9 w-9 border border-paper/25 text-lg leading-none transition-colors hover:bg-terracotta hover:border-terracotta"
            aria-label="Close (Esc)"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        ref={containerRef}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(e) => {
          const rect = containerRef.current!.getBoundingClientRect();
          if (zoomed) reset();
          else zoomTo(2.6, e.clientX - rect.left, e.clientY - rect.top);
        }}
        className="relative flex-1 touch-none select-none overflow-hidden"
        style={{ cursor: zoomed ? "grab" : "zoom-in" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={item.asset.src}
          alt={item.alt}
          draggable={false}
          className="absolute left-1/2 top-1/2 max-h-full max-w-full -translate-x-1/2 -translate-y-1/2 origin-center will-change-transform"
          style={{ transformOrigin: "center center" }}
        />
      </div>

      <p className="px-4 py-2 text-center text-[0.65rem] uppercase tracking-[0.25em] text-paper/40 md:px-6">
        Scroll or pinch to zoom · drag to pan · double-click to toggle · Esc to close
      </p>
    </div>
  );
}
