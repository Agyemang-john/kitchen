"use client";

import { useState } from "react";
import Link from "next/link";
import type { GroceryProduct } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import Price from "@/components/ui/Price";
import Pill from "@/components/ui/Pill";
import Thumb from "@/components/ui/Thumb";

export default function GroceryCard({ product }: { product: GroceryProduct }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const add = () => {
    addItem({
      key: `grocery-${product.id}`,
      type: "grocery",
      refId: product.id,
      name: product.name,
      image: product.main_image,
      unitPrice: parseFloat(product.price),
      quantity: 1,
      unit: product.unit,
      selections: {},
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-card border border-wm-line bg-white transition hover:shadow-md">
      <Link href={`/grocery/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <Thumb src={product.main_image} alt={product.name} emoji="🛒" className="h-full w-full" />
        {product.compare_at_price && (
          <span className="absolute left-2 top-2">
            <Pill tone="spark">Rollback</Pill>
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Price value={product.price} compareAt={product.compare_at_price} />
        <Link href={`/grocery/${product.slug}`} className="line-clamp-2 text-sm text-wm-ink hover:text-wm-blue">
          {product.name}
        </Link>
        <p className="text-xs text-wm-muted">
          {product.unit}
          {product.brand_name ? ` · ${product.brand_name}` : ""}
        </p>
        <div className="mt-auto pt-2">
          {product.in_stock ? (
            <button
              onClick={add}
              className="w-full rounded-full border border-wm-blue bg-white py-2 text-sm font-semibold text-wm-blue transition hover:bg-wm-blue hover:text-white"
            >
              {added ? "Added ✓" : "Add to cart"}
            </button>
          ) : (
            <span className="block text-center text-xs font-semibold text-wm-muted">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
