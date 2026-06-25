"use client";

import type { CartItem } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/format";
import QuantityStepper from "@/components/ui/QuantityStepper";
import Thumb from "@/components/ui/Thumb";
import Pill from "@/components/ui/Pill";

const typeMeta: Record<CartItem["type"], { label: string; emoji: string }> = {
  meal: { label: "Cook For Me", emoji: "🍲" },
  recipe: { label: "Ingredients", emoji: "🧺" },
  grocery: { label: "Supermarket", emoji: "🛒" },
};

export default function CartLine({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();
  const meta = typeMeta[item.type];

  return (
    <div className="flex gap-4 border-b border-wm-line py-4">
      <Thumb
        src={item.image}
        alt={item.name}
        emoji={meta.emoji}
        className="h-20 w-20 shrink-0 rounded-lg"
      />
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Pill tone="blue">{meta.label}</Pill>
            <p className="mt-1 text-sm font-semibold text-wm-ink">{item.name}</p>
            {item.summary && (
              <p className="text-xs text-wm-muted">{item.summary}</p>
            )}
            {item.specialInstructions && (
              <p className="text-xs italic text-wm-muted">
                “{item.specialInstructions}”
              </p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.key)}
            className="text-xs font-semibold text-wm-muted hover:text-red-500"
          >
            Remove
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          {/* Recipe packs are a single configured unit; others are countable */}
          {item.type === "recipe" ? (
            <span className="text-xs text-wm-muted">1 pack</span>
          ) : (
            <QuantityStepper
              size="sm"
              value={item.quantity}
              min={1}
              onChange={(q) => updateQuantity(item.key, q)}
            />
          )}
          <span className="font-bold tabular-nums">
            {money(item.unitPrice * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
