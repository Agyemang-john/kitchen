import { api } from "@/lib/api";
import type { Meal } from "@/lib/types";
import SectionHeader from "@/components/catalog/SectionHeader";
import CatalogGrid from "@/components/catalog/CatalogGrid";
import MealCard from "@/components/catalog/MealCard";
import EmptyState from "@/components/ui/EmptyState";

export const dynamic = "force-dynamic";

export default async function MealsPage() {
  let meals: Meal[] = [];
  try {
    meals = (await api.meals("?ordering=name")).results;
  } catch {
    /* backend offline */
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <SectionHeader eyebrow="Cook For Me" title="Ready-made meals" />
      <p className="mb-6 max-w-2xl text-sm text-wm-muted">
        Choose a dish and customise it your way — portion size, protein, spice and
        more. We cook it fresh and deliver it hot.
      </p>
      {meals.length > 0 ? (
        <CatalogGrid>
          {meals.map((m) => (
            <MealCard key={m.id} meal={m} />
          ))}
        </CatalogGrid>
      ) : (
        <EmptyState emoji="🍲" title="No meals yet" hint="Seed the backend to see the menu." />
      )}
    </div>
  );
}
