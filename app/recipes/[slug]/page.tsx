import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import RecipeBuilder from "@/components/recipe/RecipeBuilder";

export const dynamic = "force-dynamic";

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let recipe;
  try {
    recipe = await api.recipe(slug);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/recipes" className="text-sm font-semibold text-wm-blue hover:underline">
        ← Back to recipe packages
      </Link>
      <div className="mt-4">
        <RecipeBuilder recipe={recipe!} />
      </div>
    </div>
  );
}
