import { api } from "@/lib/api";
import type { RecipePackage } from "@/lib/types";
import SectionHeader from "@/components/catalog/SectionHeader";
import CatalogGrid from "@/components/catalog/CatalogGrid";
import RecipeCard from "@/components/catalog/RecipeCard";
import EmptyState from "@/components/ui/EmptyState";

export const dynamic = "force-dynamic";

export default async function RecipesPage() {
  let recipes: RecipePackage[] = [];
  try {
    recipes = (await api.recipes()).results;
  } catch {
    /* backend offline */
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <SectionHeader eyebrow="Get My Ingredients" title="Recipe packages" />
      <p className="mb-6 max-w-2xl text-sm text-wm-muted">
        Pick a dish you want to cook yourself. We show every ingredient with live
        prices — adjust quantities, swap brands, remove what you already have, then
        we shop it for you.
      </p>
      {recipes.length > 0 ? (
        <CatalogGrid>
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </CatalogGrid>
      ) : (
        <EmptyState emoji="🧺" title="No recipe packages yet" hint="Seed the backend to see them." />
      )}
    </div>
  );
}
