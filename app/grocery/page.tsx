import { api } from "@/lib/api";
import type { Category, GroceryProduct } from "@/lib/types";
import SectionHeader from "@/components/catalog/SectionHeader";
import CatalogGrid from "@/components/catalog/CatalogGrid";
import GroceryCard from "@/components/catalog/GroceryCard";
import DepartmentNav from "@/components/catalog/DepartmentNav";
import EmptyState from "@/components/ui/EmptyState";

export const dynamic = "force-dynamic";

export default async function GroceryPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; ordering?: string }>;
}) {
  const sp = await searchParams;
  const query = new URLSearchParams();
  if (sp.search) query.set("search", sp.search);
  if (sp.category) query.set("category", sp.category);
  query.set("ordering", sp.ordering ?? "name");

  let products: GroceryProduct[] = [];
  let tree: Category[] = [];
  try {
    [products, tree] = await Promise.all([
      api.grocery(`?${query.toString()}`).then((r) => r.results),
      api.categoryTree("grocery"),
    ]);
  } catch {
    /* backend offline */
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <SectionHeader eyebrow="Supermarket" title="Shop groceries" />
      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        {/* Department tree sidebar */}
        <aside className="hidden lg:block">
          <DepartmentNav tree={tree} activeId={sp.category} />
        </aside>

        {/* Results */}
        <div>
          {sp.search && (
            <p className="mb-4 text-sm text-wm-muted">
              Results for <span className="font-semibold text-wm-ink">“{sp.search}”</span>
            </p>
          )}
          {products.length > 0 ? (
            <CatalogGrid>
              {products.map((p) => (
                <GroceryCard key={p.id} product={p} />
              ))}
            </CatalogGrid>
          ) : (
            <EmptyState
              emoji="🛒"
              title="Nothing found"
              hint="Try another search or seed the backend."
            />
          )}
        </div>
      </div>
    </div>
  );
}
