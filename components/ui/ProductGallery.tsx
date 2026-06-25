"use client";

import { useState } from "react";
import ZoomableImage from "./ZoomableImage";

/**
 * Walmart-style gallery: a large zoomable main image plus a thumbnail strip
 * (vertical on desktop, horizontal scroll on mobile). Falls back to an emoji
 * tile when a product has no images yet.
 */
export default function ProductGallery({
  images,
  alt,
  emoji = "🛒",
}: {
  images: string[];
  alt: string;
  emoji?: string;
}) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-card border border-wm-line bg-gradient-to-br from-wm-sky/60 to-white text-7xl">
        {emoji}
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto sm:flex-col sm:overflow-visible">
        {images.map((src, i) => (
          <button
            key={src + i}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
              active === i ? "border-wm-blue" : "border-wm-line hover:border-wm-blue/50"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${alt} thumbnail ${i + 1}`} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1">
        <ZoomableImage
          src={images[active]}
          alt={alt}
          className="aspect-square w-full rounded-card border border-wm-line"
        />
      </div>
    </div>
  );
}
