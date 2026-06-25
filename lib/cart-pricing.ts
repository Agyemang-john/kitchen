// Client-side price computation that MIRRORS backend cart/pricing.py.
// The server always recomputes at checkout, so this is purely for instant UI
// feedback as the customer tweaks options.
//
// Each option stores a single numeric "value": a piece count for UNIT options
// (e.g. 2 chicken) or a weight for WEIGHT options (e.g. 0.5 kg). The cost of an
// option is always price × value, so "no chicken" is simply value 0.

import type { CustomizationOption, Meal, RecipePackage } from "./types";

/** Selected meal options, keyed by group id → { option id → value }. */
export type MealSelections = Record<number, Record<number, number>>;

/** Per-ingredient recipe choices, keyed by ingredient id. */
export interface RecipeLine {
  productId: number;
  quantity: number;
  removed: boolean;
}
export type RecipeSelections = Record<number, RecipeLine>;

const num = (v: string | number) =>
  typeof v === "number" ? v : parseFloat(v || "0");

export function optionInitialValue(opt: CustomizationOption): number {
  const dq = num(opt.default_quantity);
  if (dq > 0) return dq;
  return opt.is_default ? 1 : 0;
}

export function priceMeal(meal: Meal, selections: MealSelections): number {
  let total = num(meal.base_price);
  for (const group of meal.customization_groups ?? []) {
    const picked = selections[group.id] ?? {};
    for (const option of group.options) {
      const value = picked[option.id] ?? 0;
      if (value > 0) {
        total += num(option.price) * Math.min(value, num(option.max_quantity));
      }
    }
  }
  return round(total);
}

export function priceRecipe(
  pkg: RecipePackage,
  selections: RecipeSelections,
): number {
  let total = 0;
  for (const ing of pkg.ingredients ?? []) {
    const line = selections[ing.id];
    if (line?.removed && ing.is_removable) continue;
    const productId = line?.productId ?? ing.product.id;
    const product =
      productId === ing.product.id
        ? ing.product
        : ing.alternatives.find((a) => a.id === productId) ?? ing.product;
    const qty = line?.quantity ?? num(ing.default_quantity);
    total += num(product.price) * qty;
  }
  return round(total);
}

/** Build the default selection map for a meal. */
export function defaultMealSelections(meal: Meal): MealSelections {
  const sel: MealSelections = {};
  for (const group of meal.customization_groups ?? []) {
    sel[group.id] = {};
    for (const opt of group.options) {
      const v = optionInitialValue(opt);
      if (v > 0) sel[group.id][opt.id] = v;
    }
  }
  return sel;
}

export function defaultRecipeSelections(pkg: RecipePackage): RecipeSelections {
  const sel: RecipeSelections = {};
  for (const ing of pkg.ingredients ?? []) {
    sel[ing.id] = {
      productId: ing.product.id,
      quantity: num(ing.default_quantity),
      removed: false,
    };
  }
  return sel;
}

/** Serialise meal selections into the shape the backend expects. */
export function serializeMeal(selections: MealSelections) {
  const groups: Record<string, { options: Record<string, number> }> = {};
  for (const [groupId, opts] of Object.entries(selections)) {
    groups[groupId] = { options: {} };
    for (const [optId, value] of Object.entries(opts)) {
      if (value > 0) groups[groupId].options[optId] = value;
    }
  }
  return { groups };
}

export function serializeRecipe(selections: RecipeSelections) {
  const ingredients: Record<string, RecipeLine & { product_id: number }> = {};
  for (const [id, line] of Object.entries(selections)) {
    ingredients[id] = { ...line, product_id: line.productId };
  }
  return { ingredients };
}

/** Human-readable summary of meal choices for the cart line. */
export function mealSummary(meal: Meal, selections: MealSelections): string {
  const parts: string[] = [];
  for (const group of meal.customization_groups ?? []) {
    const picked = selections[group.id] ?? {};
    for (const opt of group.options) {
      const v = picked[opt.id] ?? 0;
      if (v <= 0) continue;
      if (opt.pricing === "weight") {
        parts.push(`${v}${opt.measure_unit} ${opt.name}`);
      } else if (v > 1 || group.select_type === "quantity") {
        parts.push(`${v}× ${opt.name}`);
      } else {
        parts.push(opt.name);
      }
    }
  }
  return parts.join(" · ");
}

function round(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
