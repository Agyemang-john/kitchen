import Link from "next/link";
import { api } from "@/lib/api";
import Hero from "@/components/home/Hero";
import ServiceCards from "@/components/home/ServiceCards";
import SectionHeader from "@/components/catalog/SectionHeader";
import Carousel, { CarouselItem } from "@/components/ui/Carousel";
import MealCard from "@/components/catalog/MealCard";
import RecipeCard from "@/components/catalog/RecipeCard";
import GroceryCard from "@/components/catalog/GroceryCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [meals, recipes, grocery] = await Promise.all([
    safe(() => api.meals("?ordering=name")),
    safe(() => api.recipes()),
    safe(() => api.grocery()),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-6">
      <Hero />
      <ServiceCards />

      {meals.length > 0 && (
        <section>
          <SectionHeader eyebrow="Cook For Me" title="Meals to order">
            <Link href="/meals" className="text-sm font-semibold text-wm-blue hover:underline">
              View all →
            </Link>
          </SectionHeader>
          <Carousel>
            {meals.map((m) => (
              <CarouselItem key={m.id}>
                <MealCard meal={m} />
              </CarouselItem>
            ))}
          </Carousel>
        </section>
      )}

      {recipes.length > 0 && (
        <section>
          <SectionHeader eyebrow="Get My Ingredients" title="Recipe packages">
            <Link href="/recipes" className="text-sm font-semibold text-wm-blue hover:underline">
              View all →
            </Link>
          </SectionHeader>
          <Carousel>
            {recipes.map((r) => (
              <CarouselItem key={r.id}>
                <RecipeCard recipe={r} />
              </CarouselItem>
            ))}
          </Carousel>
        </section>
      )}

      {grocery.length > 0 && (
        <section>
          <SectionHeader eyebrow="Supermarket" title="Fresh from the aisles">
            <Link href="/grocery" className="text-sm font-semibold text-wm-blue hover:underline">
              View all →
            </Link>
          </SectionHeader>
          <Carousel>
            {grocery.map((p) => (
              <CarouselItem key={p.id}>
                <GroceryCard product={p} />
              </CarouselItem>
            ))}
          </Carousel>
        </section>
      )}
    </div>
  );
}

/** Server-side safe fetch — returns an empty list if the API is unreachable. */
async function safe<T>(fn: () => Promise<{ results: T[] }>): Promise<T[]> {
  try {
    return (await fn()).results;
  } catch {
    return [];
  }
}
