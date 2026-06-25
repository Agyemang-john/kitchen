"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { RecipePackage } from "@/lib/types";
import {
  defaultRecipeSelections,
  priceRecipe,
  serializeRecipe,
  type RecipeSelections,
  type RecipeLine,
} from "@/lib/cart-pricing";
import { money } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";
import IngredientRow from "./IngredientRow";

export default function RecipeBuilder({ recipe }: { recipe: RecipePackage }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selections, setSelections] = useState<RecipeSelections>(() =>
    defaultRecipeSelections(recipe),
  );

  const total = useMemo(() => priceRecipe(recipe, selections), [recipe, selections]);
  const activeCount = Object.values(selections).filter((l) => !l.removed).length;

  const setLine = (id: number, next: RecipeLine) =>
    setSelections((prev) => ({ ...prev, [id]: next }));

  const addToCart = () => {
    addItem({
      key: `recipe-${recipe.id}-${JSON.stringify(selections)}`,
      type: "recipe",
      refId: recipe.id,
      name: `${recipe.name} — ingredient pack`,
      image: recipe.main_image,
      unitPrice: total,
      quantity: 1,
      selections: serializeRecipe(selections),
      summary: `${activeCount} ingredients`,
    });
    router.push("/cart");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <p className="text-sm text-wm-muted">{recipe.category_name}</p>
        <h1 className="mt-1 text-3xl font-extrabold text-wm-ink">{recipe.name}</h1>
        <div className="mt-2 flex items-center gap-2">
          <Pill tone="spark">Get My Ingredients</Pill>
          <Pill tone="blue">Serves {recipe.serves}</Pill>
        </div>
        {recipe.description && (
          <p className="mt-3 text-sm text-wm-muted">{recipe.description}</p>
        )}

        <div className="mt-6 rounded-card border border-wm-line bg-white p-4">
          <h2 className="mb-2 text-sm font-bold text-wm-ink">
            Your shopping list — adjust anything
          </h2>
          {(recipe.ingredients ?? []).map((ing) => (
            <IngredientRow
              key={ing.id}
              ingredient={ing}
              line={selections[ing.id]}
              onChange={(next) => setLine(ing.id, next)}
            />
          ))}
        </div>
      </div>

      {/* Live summary */}
      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-card border border-wm-line bg-white p-5">
          <h3 className="text-sm font-bold text-wm-ink">Ingredient total</h3>
          <p className="mt-1 text-3xl font-extrabold">{money(total)}</p>
          <p className="mt-1 text-xs text-wm-muted">
            {activeCount} items · recalculated as you edit
          </p>
          <Button full size="lg" className="mt-4" onClick={addToCart}>
            Add pack to cart
          </Button>
          <p className="mt-3 text-center text-xs text-wm-muted">
            We’ll buy these and deliver them to your door.
          </p>
        </div>
      </aside>
    </div>
  );
}
