"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { GroceryProduct } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/format";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import Price from "@/components/ui/Price";
import ProductGallery from "@/components/ui/ProductGallery";

export default function GroceryDetail({ product }: { product: GroceryProduct }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const images = product.gallery ?? (product.main_image ? [product.main_image] : []);

  const add = (goToCart: boolean) => {
    addItem({
      key: `grocery-${product.id}`,
      type: "grocery",
      refId: product.id,
      name: product.name,
      image: product.main_image,
      unitPrice: parseFloat(product.price),
      quantity: qty,
      unit: product.unit,
      selections: {},
    });
    if (goToCart) router.push("/cart");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="lg:sticky lg:top-36 lg:self-start">
        <ProductGallery images={images} alt={product.name} emoji="🛒" />
      </div>

      <div>
        <p className="text-sm text-wm-muted">{product.category_name}</p>
        <h1 className="mt-1 text-3xl font-extrabold text-wm-ink">{product.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {product.brand_name && <Pill tone="blue">{product.brand_name}</Pill>}
          {product.in_stock ? (
            <Pill tone="green">In stock</Pill>
          ) : (
            <Pill tone="neutral">Out of stock</Pill>
          )}
          <span className="text-xs text-wm-muted">Sold per {product.unit}</span>
        </div>

        <div className="mt-4">
          <Price value={product.price} compareAt={product.compare_at_price} size="lg" />
        </div>

        {product.description && (
          <p className="mt-3 text-sm text-wm-muted">{product.description}</p>
        )}

        <div className="mt-6 flex items-center gap-4">
          <div className="flex items-center rounded-full border border-wm-line">
            <button
              className="px-4 py-2 text-lg font-bold text-wm-blue"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="w-8 text-center font-semibold">{qty}</span>
            <button
              className="px-4 py-2 text-lg font-bold text-wm-blue"
              onClick={() => setQty((q) => q + 1)}
            >
              +
            </button>
          </div>
          <p className="text-sm text-wm-muted">
            Subtotal{" "}
            <span className="font-bold text-wm-ink">
              {money(parseFloat(product.price) * qty)}
            </span>
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button size="lg" disabled={!product.in_stock} onClick={() => add(false)}>
            Add to cart
          </Button>
          <Button
            size="lg"
            variant="spark"
            disabled={!product.in_stock}
            onClick={() => add(true)}
          >
            Buy now
          </Button>
        </div>
      </div>
    </div>
  );
}
