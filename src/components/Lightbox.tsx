"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

const MAX_ZOOM = 5; // 500%
const STEP = 1.5; // each + / - press
const CLICK_ZOOM = 2.5; // a click or tap on the photo
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type View = { scale: number; x: number; y: number };
const FIT: View = { scale: 1, x: 0, y: 0 };

/**
 * Full-screen photo viewer with zoom.
 * Zoom: click the photo, scroll the mouse wheel, pinch on a phone or trackpad, use the + / - buttons or keys.
 * Move: drag while zoomed. Reset: the Reset button or the 0 key. Esc closes.
 */
export function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: ImageAsset[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [view, setView] = useState<View>(FIT);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const down = useRef({ x: 0, y: 0 });
  const moved = useRef(false);
  const natural = useRef<{ index: number; w: number; h: number } | null>(null);
  const [overImage, setOverImage] = useState(true);
  const count = images.length;
  const img = images[index];

  /** Change the zoom, keeping the point under (cx, cy) fixed on screen. */
  const update = useCallback((next: (scale: number) => number, cx?: number, cy?: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    const qx = (cx ?? r.left + r.width / 2) - (r.left + r.width / 2);
    const qy = (cy ?? r.top + r.height / 2) - (r.top + r.height / 2);
    setView((v) => {
      const s = clamp(next(v.scale), 1, MAX_ZOOM);
      if (s === 1) return FIT;
      const k = s / v.scale;
      const mx = ((s - 1) * r.width) / 2;
      const my = ((s - 1) * r.height) / 2;
      return { scale: s, x: clamp(qx - k * (qx - v.x), -mx, mx), y: clamp(qy - k * (qy - v.y), -my, my) };
    });
  }, []);

  // Every photo opens fully visible.
  useEffect(() => {
    setView(FIT);
  }, [index]);

  // Stop the page behind from scrolling, and focus the close button once.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Mouse wheel and trackpad pinch.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025));
      update((s) => s * factor, e.clientX, e.clientY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [update]);

  // Keyboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && count > 1 && view.scale === 1) onIndex((index - 1 + count) % count);
      else if (e.key === "ArrowRight" && count > 1 && view.scale === 1) onIndex((index + 1) % count);
      else if (e.key === "+" || e.key === "=") update((s) => s * STEP);
      else if (e.key === "-" || e.key === "_") update((s) => s / STEP);
      else if (e.key === "0") update(() => 1);
      else if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, count, view.scale, onClose, onIndex, update]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      down.current = { x: e.clientX, y: e.clientY };
      moved.current = false;
    }
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, scale: view.scale };
      moved.current = true;
    }
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) {
      setOverImage(hitsImage(e.clientX, e.clientY));
      return;
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const target = pinch.current.scale * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.dist);
      update(() => target, (a.x + b.x) / 2, (a.y + b.y) / 2);
      return;
    }

    if (Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) > 5) moved.current = true;
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    setView((v) => {
      if (v.scale === 1) return v;
      const mx = ((v.scale - 1) * r.width) / 2;
      const my = ((v.scale - 1) * r.height) / 2;
      return { ...v, x: clamp(v.x + dx, -mx, mx), y: clamp(v.y + dy, -my, my) };
    });
  };

  const endPointer = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) {
      setDragging(false);
      // A click (not a drag): on the photo it toggles zoom, on the empty space around it it closes the viewer.
      if (!moved.current && !cancelled) {
        if (hitsImage(e.clientX, e.clientY)) update((s) => (s > 1 ? 1 : CLICK_ZOOM), e.clientX, e.clientY);
        else onClose();
      }
    }
  };

  /** True when the point is on the photo itself, false on the empty space around it. */
  const hitsImage = (clientX: number, clientY: number) => {
    const r = stage.current?.getBoundingClientRect();
    const n = natural.current;
    if (!r || !n || n.index !== index || !n.w || !n.h) return true;
    const ratio = n.w / n.h;
    const wide = r.width / r.height > ratio;
    const fitW = wide ? r.height * ratio : r.width;
    const fitH = wide ? r.height : r.width / ratio;
    const dx = Math.abs(clientX - (r.left + r.width / 2 + view.x));
    const dy = Math.abs(clientY - (r.top + r.height / 2 + view.y));
    return dx <= (fitW * view.scale) / 2 + 1 && dy <= (fitH * view.scale) / 2 + 1;
  };

  const zoomed = view.scale > 1;
  const iconBtn = "flex h-11 w-11 items-center justify-center transition-opacity disabled:opacity-30";

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
      className="fixed inset-0 z-[60] bg-charcoal/95 text-ivory"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute left-2 top-3 z-10 flex items-center">
        <button type="button" onClick={() => update((s) => s / STEP)} disabled={!zoomed} aria-label="Zoom out" className={iconBtn}>
          <ZoomOut size={22} strokeWidth={1.25} />
        </button>
        <span className="w-12 text-center text-[13px] tabular-nums" aria-live="polite">
          {Math.round(view.scale * 100)}%
        </span>
        <button type="button" onClick={() => update((s) => s * STEP)} disabled={view.scale >= MAX_ZOOM} aria-label="Zoom in" className={iconBtn}>
          <ZoomIn size={22} strokeWidth={1.25} />
        </button>
        {zoomed && (
          <button type="button" onClick={() => update(() => 1)} className="ml-2 h-11 px-3 text-xs font-medium uppercase tracking-label">
            Reset
          </button>
        )}
      </div>

      <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close gallery" className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center">
        <X size={26} strokeWidth={1.25} />
      </button>

      <div
        ref={stage}
        className={cn(
          "absolute inset-x-2 bottom-16 top-16 touch-none select-none overflow-hidden sm:inset-x-16",
          !overImage ? "cursor-pointer" : zoomed ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in",
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endPointer(e)}
        onPointerCancel={(e) => endPointer(e, true)}
      >
        <div
          className={cn("absolute inset-0", !dragging && "transition-transform duration-200 ease-out motion-reduce:transition-none")}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="100vw"
            draggable={false}
            className="object-contain"
            onLoad={(e) => {
              natural.current = { index, w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight };
            }}
          />
        </div>
      </div>

      {count > 1 && (
        <>
          <button type="button" onClick={() => onIndex((index - 1 + count) % count)} aria-label="Previous image" className="absolute left-1 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center sm:left-4">
            <ChevronLeft size={30} strokeWidth={1.25} />
          </button>
          <button type="button" onClick={() => onIndex((index + 1) % count)} aria-label="Next image" className="absolute right-1 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center sm:right-4">
            <ChevronRight size={30} strokeWidth={1.25} />
          </button>
        </>
      )}

      <p className="absolute inset-x-0 bottom-5 text-center text-[13px] text-sand" aria-live="polite">
        {index + 1} / {count}
      </p>
      <p className="absolute bottom-5 left-4 hidden text-[13px] text-sand sm:block">Click photo to zoom, click outside to close</p>
    </div>
  );
}
