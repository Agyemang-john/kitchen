"use client";

import type { RecipeIngredient } from "@/lib/types";
import type { RecipeLine } from "@/lib/cart-pricing";
import { money } from "@/lib/format";
import QuantityStepper from "@/components/ui/QuantityStepper";
import Thumb from "@/components/ui/Thumb";

interface Props {
  ingredient: RecipeIngredient;
  line: RecipeLine;
  onChange: (next: RecipeLine) => void;
}

export default function IngredientRow({ ingredient, line, onChange }: Props) {
  // All choosable products: the default plus any brand/type alternatives.
  const choices = [ingredient.product, ...ingredient.alternatives];
  const chosen = choices.find((p) => p.id === line.productId) ?? ingredient.product;
  const removed = line.removed;
  const lineTotal = removed ? 0 : parseFloat(chosen.price) * line.quantity;

  return (
    <div
      className={`flex flex-wrap items-center gap-3 border-b border-wm-line py-3 ${
        removed ? "opacity-50" : ""
      }`}
    >
      <Thumb
        src={chosen.main_image}
        alt={chosen.name}
        emoji="🥘"
        className="h-14 w-14 shrink-0 rounded-lg"
      />

      <div className="min-w-[8rem] flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-wm-ink">{chosen.name}</p>
          {ingredient.is_optional && (
            <span className="text-[11px] font-semibold text-wm-muted">optional</span>
          )}
        </div>
        <p className="text-xs text-wm-muted">
          {money(chosen.price)} / {chosen.unit}
        </p>

        {/* Brand / type swap */}
        {choices.length > 1 && !removed && (
          <select
            value={line.productId}
            onChange={(e) => onChange({ ...line, productId: Number(e.target.value) })}
            className="mt-1 rounded-md border border-wm-line bg-white px-2 py-1 text-xs outline-none focus:border-wm-blue"
          >
            {choices.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand_name ? `${p.brand_name} — ` : ""}
                {p.name} ({money(p.price)})
              </option>
            ))}
          </select>
        )}
      </div>

      {!removed ? (
        <QuantityStepper
          size="sm"
          value={line.quantity}
          min={1}
          max={50}
          onChange={(q) => onChange({ ...line, quantity: q })}
        />
      ) : (
        <button
          onClick={() => onChange({ ...line, removed: false })}
          className="text-xs font-semibold text-wm-blue hover:underline"
        >
          Add back
        </button>
      )}

      <div className="w-20 text-right text-sm font-bold tabular-nums">
        {money(lineTotal)}
      </div>

      {ingredient.is_removable && !removed && (
        <button
          aria-label="Remove ingredient"
          onClick={() => onChange({ ...line, removed: true })}
          className="text-wm-muted transition hover:text-red-500"
        >
          ✕
        </button>
      )}
    </div>
  );
}
