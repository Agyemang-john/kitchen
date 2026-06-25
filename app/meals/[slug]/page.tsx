import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import MealCustomizer from "@/components/meal/MealCustomizer";

export const dynamic = "force-dynamic";

export default async function MealDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let meal;
  try {
    meal = await api.meal(slug);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/meals" className="text-sm font-semibold text-wm-blue hover:underline">
        ← Back to meals
      </Link>
      <div className="mt-4">
        <MealCustomizer meal={meal!} />
      </div>
    </div>
  );
}
