import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import GroceryDetail from "@/components/catalog/GroceryDetail";

export const dynamic = "force-dynamic";

export default async function GroceryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let product;
  try {
    product = await api.groceryItem(slug);
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/grocery" className="text-sm font-semibold text-wm-blue hover:underline">
        ← Back to supermarket
      </Link>
      <div className="mt-4">
        <GroceryDetail product={product!} />
      </div>
    </div>
  );
}
