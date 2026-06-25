"use client";

import { useRef, useState } from "react";

/**
 * Walmart-style zoomable product image.
 *  - Desktop: hover and the image magnifies, following the cursor.
 *  - Mobile/touch: pinch with two fingers to zoom, drag to pan, double-tap to reset.
 */
export default function ZoomableImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [pan, setPan] = useState({ x: 0, y: 0 });

  // Touch gesture bookkeeping
  const gesture = useRef({
    startDist: 0,
    startScale: 1,
    lastX: 0,
    lastY: 0,
    lastTap: 0,
  });

  // ---- Desktop hover magnify ----
  const onMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
    if (scale === 1) setScale(2.4);
  };
  const onMouseLeave = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  // ---- Touch pinch / pan / double-tap ----
  const dist = (t: React.TouchList) =>
    Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      gesture.current.startDist = dist(e.touches);
      gesture.current.startScale = scale;
      setOrigin({ x: 50, y: 50 });
    } else if (e.touches.length === 1) {
      gesture.current.lastX = e.touches[0].clientX;
      gesture.current.lastY = e.touches[0].clientY;
      const now = Date.now();
      if (now - gesture.current.lastTap < 280) {
        // double-tap toggles zoom
        setScale((s) => (s > 1 ? 1 : 2.4));
        setPan({ x: 0, y: 0 });
      }
      gesture.current.lastTap = now;
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const ratio = dist(e.touches) / (gesture.current.startDist || 1);
      const next = Math.min(4, Math.max(1, gesture.current.startScale * ratio));
      setScale(next);
    } else if (e.touches.length === 1 && scale > 1) {
      e.preventDefault();
      const dx = e.touches[0].clientX - gesture.current.lastX;
      const dy = e.touches[0].clientY - gesture.current.lastY;
      gesture.current.lastX = e.touches[0].clientX;
      gesture.current.lastY = e.touches[0].clientY;
      setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
    }
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-white ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      style={{ touchAction: "none", cursor: scale > 1 ? "zoom-out" : "zoom-in" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="h-full w-full select-none object-cover transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          transformOrigin: `${origin.x}% ${origin.y}%`,
        }}
      />
      <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">
        🔍 Hover / pinch to zoom
      </span>
    </div>
  );
}
