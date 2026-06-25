"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { money } from "@/lib/format";
import Button from "@/components/ui/Button";
import CartLine from "./CartLine";

export default function CartView() {
  const { items, subtotal, count, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-2xl font-extrabold">Your basket is empty</h1>
        <p className="mt-2 text-sm text-wm-muted">
          Add a meal to cook, an ingredient pack, or a few groceries — they all
          share one basket.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/meals"><Button>Browse meals</Button></Link>
          <Link href="/grocery"><Button variant="outline">Shop groceries</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold">Your basket ({count})</h1>
          <button
            onClick={clear}
            className="text-sm font-semibold text-wm-muted hover:text-red-500"
          >
            Clear all
          </button>
        </div>
        <div className="rounded-card border border-wm-line bg-white px-5">
          {items.map((item) => (
            <CartLine key={item.key} item={item} />
          ))}
        </div>
      </div>

      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-card border border-wm-line bg-white p-5">
          <h2 className="text-lg font-bold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-wm-muted">Subtotal</dt>
              <dd className="font-semibold">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-wm-muted">Delivery</dt>
              <dd className="text-wm-muted">Calculated at checkout</dd>
            </div>
          </dl>
          <div className="mt-3 flex justify-between border-t border-wm-line pt-3">
            <span className="font-bold">Estimated total</span>
            <span className="text-xl font-extrabold">{money(subtotal)}</span>
          </div>
          <Link href="/checkout">
            <Button full size="lg" className="mt-4">
              Continue to checkout
            </Button>
          </Link>
          <p className="mt-3 text-center text-xs text-wm-muted">
            Mobile Money & card accepted
          </p>
        </div>
      </aside>
    </div>
  );
}
