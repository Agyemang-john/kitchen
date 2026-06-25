"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Meal } from "@/lib/types";
import {
  defaultMealSelections,
  mealSummary,
  priceMeal,
  serializeMeal,
  type MealSelections,
} from "@/lib/cart-pricing";
import { money } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import ProductGallery from "@/components/ui/ProductGallery";
import Pill from "@/components/ui/Pill";
import OptionGroup from "./OptionGroup";

export default function MealCustomizer({ meal }: { meal: Meal }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selections, setSelections] = useState<MealSelections>(() =>
    defaultMealSelections(meal),
  );
  const [instructions, setInstructions] = useState("");
  const [qty, setQty] = useState(1);

  const unitPrice = useMemo(() => priceMeal(meal, selections), [meal, selections]);
  const summary = useMemo(() => mealSummary(meal, selections), [meal, selections]);

  const images = meal.gallery ?? (meal.main_image ? [meal.main_image] : []);

  const missingRequired = (meal.customization_groups ?? []).some(
    (g) =>
      g.is_required &&
      Object.values(selections[g.id] ?? {}).filter((q) => q > 0).length === 0,
  );

  const addToCart = () => {
    addItem({
      key: `meal-${meal.id}-${JSON.stringify(selections)}`,
      type: "meal",
      refId: meal.id,
      name: meal.name,
      image: meal.main_image,
      unitPrice,
      quantity: qty,
      selections: serializeMeal(selections),
      summary,
      specialInstructions: instructions,
    });
    router.push("/cart");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Visual gallery */}
      <div className="lg:sticky lg:top-36 lg:self-start">
        <ProductGallery images={images} alt={meal.name} emoji="🍲" />
      </div>

      {/* Configurator */}
      <div>
        <p className="text-sm text-wm-muted">{meal.category_name}</p>
        <h1 className="mt-1 text-3xl font-extrabold text-wm-ink">{meal.name}</h1>
        <div className="mt-2 flex items-center gap-2">
          <Pill tone="green">Cook For Me</Pill>
          <Pill tone="blue">~{meal.prep_minutes} min</Pill>
        </div>
        {meal.description && (
          <p className="mt-3 text-sm text-wm-muted">{meal.description}</p>
        )}

        <div className="mt-4">
          {(meal.customization_groups ?? []).map((group) => (
            <OptionGroup
              key={group.id}
              group={group}
              value={selections[group.id] ?? {}}
              onChange={(next) =>
                setSelections((prev) => ({ ...prev, [group.id]: next }))
              }
            />
          ))}
        </div>

        <div className="border-t border-wm-line py-4">
          <label className="text-sm font-bold text-wm-ink">Special instructions</label>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={2}
            placeholder="e.g. Less salt, well-grilled fish"
            className="mt-2 w-full rounded-lg border border-wm-line p-3 text-sm outline-none focus:border-wm-blue"
          />
        </div>

        {/* Sticky add bar */}
        <div className="sticky bottom-0 -mx-1 flex items-center justify-between gap-4 rounded-t-card bg-white py-3">
          <div>
            <p className="text-xs text-wm-muted">Total</p>
            <p className="text-2xl font-extrabold">{money(unitPrice * qty)}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-wm-line">
              <button
                className="px-3 text-lg font-bold text-wm-blue"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="w-6 text-center font-semibold">{qty}</span>
              <button
                className="px-3 text-lg font-bold text-wm-blue"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <Button size="lg" disabled={missingRequired} onClick={addToCart}>
              Add to cart
            </Button>
          </div>
        </div>
        {missingRequired && (
          <p className="text-right text-xs font-semibold text-wm-spark-dark">
            Please complete the required options.
          </p>
        )}
      </div>
    </div>
  );
}
