import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="overflow-hidden rounded-card bg-gradient-to-br from-wm-sky to-white p-8 md:p-12">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-wide text-wm-blue">
          Three services · one basket
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-wm-blue-ink md:text-5xl">
          Cook for me. Get my ingredients. Shop the supermarket.
        </h1>
        <p className="mt-4 text-base text-wm-ink/80">
          Order a freshly cooked meal, hand us your recipe and we’ll buy every
          ingredient, or fill your trolley the Walmart way — and check out once.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/meals"><Button size="lg">Order a meal</Button></Link>
          <Link href="/recipes">
            <Button size="lg" variant="spark">Build an ingredient pack</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
