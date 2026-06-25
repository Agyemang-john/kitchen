import Link from "next/link";
import type { RecipePackage } from "@/lib/types";
import Thumb from "@/components/ui/Thumb";
import Pill from "@/components/ui/Pill";

export default function RecipeCard({ recipe }: { recipe: RecipePackage }) {
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-wm-line bg-white transition hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden">
        <Thumb
          src={recipe.main_image}
          alt={recipe.name}
          emoji="🧺"
          className="h-full w-full transition group-hover:scale-105"
        />
        <span className="absolute left-2 top-2">
          <Pill tone="spark">Serves {recipe.serves}</Pill>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs text-wm-muted">{recipe.category_name}</p>
        <h3 className="line-clamp-2 text-sm font-semibold text-wm-ink">{recipe.name}</h3>
        <span className="mt-auto pt-2 text-xs font-semibold text-wm-blue">
          Build ingredient list →
        </span>
      </div>
    </Link>
  );
}
