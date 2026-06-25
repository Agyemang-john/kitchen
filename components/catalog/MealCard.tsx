import Link from "next/link";
import type { Meal } from "@/lib/types";
import { money } from "@/lib/format";
import Thumb from "@/components/ui/Thumb";
import Pill from "@/components/ui/Pill";

export default function MealCard({ meal }: { meal: Meal }) {
  return (
    <Link
      href={`/meals/${meal.slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-wm-line bg-white transition hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden">
        <Thumb
          src={meal.main_image}
          alt={meal.name}
          emoji="🍲"
          className="h-full w-full transition group-hover:scale-105"
        />
        {!meal.is_available && (
          <span className="absolute left-2 top-2">
            <Pill tone="neutral">Sold out</Pill>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs text-wm-muted">{meal.category_name}</p>
        <h3 className="line-clamp-2 text-sm font-semibold text-wm-ink">{meal.name}</h3>
        <div className="mt-auto pt-2">
          <p className="text-[11px] text-wm-muted">from</p>
          <p className="text-lg font-bold">{money(meal.base_price)}</p>
          <span className="mt-1 inline-block text-xs font-semibold text-wm-blue">
            Customize →
          </span>
        </div>
      </div>
    </Link>
  );
}
