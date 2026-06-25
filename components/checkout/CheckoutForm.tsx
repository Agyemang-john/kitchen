"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { money } from "@/lib/format";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

interface Zone {
  id: number;
  name: string;
  fee: string;
}

export default function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const [zones, setZones] = useState<Zone[]>([]);
  const [zoneId, setZoneId] = useState<number | null>(null);
  const [method, setMethod] = useState<"momo" | "card">("momo");
  const [placed, setPlaced] = useState<string | null>(null);
  const [form, setForm] = useState({
    recipient_name: "",
    phone: "",
    region: "",
    city: "",
    area: "",
    landmark: "",
  });

  useEffect(() => {
    api
      .deliveryZones()
      .then((r) => {
        setZones(r.results);
        if (r.results[0]) setZoneId(r.results[0].id);
      })
      .catch(() => setZones([]));
  }, []);

  const deliveryFee = useMemo(() => {
    const z = zones.find((z) => z.id === zoneId);
    return z ? parseFloat(z.fee) : 0;
  }, [zones, zoneId]);

  const total = subtotal + deliveryFee;
  const canPlace =
    items.length > 0 && form.recipient_name && form.phone && form.area && form.city;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo confirmation. With an authenticated session you would instead:
    //   1. POST each cart item to /cart/items/
    //   2. POST /orders/checkout/ { address_id, delivery_zone_id }
    //   3. POST /payments/initiate/ { order_number, method } and redirect.
    const ref = "NM-" + Math.random().toString(36).slice(2, 12).toUpperCase();
    setPlaced(ref);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-lg rounded-card border border-wm-line bg-white p-8 text-center">
        <p className="text-6xl">✅</p>
        <h1 className="mt-4 text-2xl font-extrabold">Order placed!</h1>
        <p className="mt-2 text-sm text-wm-muted">
          Your order number is <span className="font-bold text-wm-ink">{placed}</span>.
          You’ll get notifications as we confirm, prepare, shop and dispatch it.
        </p>
        <div className="mt-6">
          <Link href="/"><Button>Continue shopping</Button></Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 text-center text-wm-muted">
        Your basket is empty.{" "}
        <Link href="/" className="font-semibold text-wm-blue">Go shopping →</Link>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-wm-line p-3 text-sm outline-none focus:border-wm-blue";

  return (
    <form onSubmit={placeOrder} className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-6">
        {/* Delivery */}
        <section className="rounded-card border border-wm-line bg-white p-5">
          <h2 className="mb-4 text-lg font-bold">Delivery information</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Full name" className={field}
              value={form.recipient_name}
              onChange={(e) => setForm({ ...form, recipient_name: e.target.value })} />
            <input required placeholder="Phone number" className={field}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input required placeholder="Region" className={field}
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })} />
            <input required placeholder="City / Town" className={field}
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <input required placeholder="Area / Suburb" className={field}
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })} />
            <input placeholder="Landmark (optional)" className={field}
              value={form.landmark}
              onChange={(e) => setForm({ ...form, landmark: e.target.value })} />
          </div>

          <h3 className="mb-2 mt-5 text-sm font-bold">Delivery area</h3>
          <div className="grid gap-2 sm:grid-cols-3">
            {zones.map((z) => (
              <label
                key={z.id}
                className={`cursor-pointer rounded-lg border p-3 text-sm ${
                  zoneId === z.id ? "border-wm-blue bg-wm-sky/30" : "border-wm-line"
                }`}
              >
                <input type="radio" name="zone" className="sr-only"
                  checked={zoneId === z.id} onChange={() => setZoneId(z.id)} />
                <span className="block font-semibold">{z.name}</span>
                <span className="text-xs text-wm-muted">{money(z.fee)}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Payment */}
        <section className="rounded-card border border-wm-line bg-white p-5">
          <h2 className="mb-4 text-lg font-bold">Payment method</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              ["momo", "📱 Mobile Money", "MTN, Telecel, AirtelTigo"],
              ["card", "💳 Card", "Visa / Mastercard"],
            ] as const).map(([value, label, hint]) => (
              <label
                key={value}
                className={`cursor-pointer rounded-lg border p-4 ${
                  method === value ? "border-wm-blue bg-wm-sky/30" : "border-wm-line"
                }`}
              >
                <input type="radio" name="method" className="sr-only"
                  checked={method === value} onChange={() => setMethod(value)} />
                <span className="block font-semibold">{label}</span>
                <span className="text-xs text-wm-muted">{hint}</span>
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-card border border-wm-line bg-white p-5">
          <h2 className="text-lg font-bold">Order summary</h2>
          <ul className="mt-3 max-h-56 space-y-2 overflow-auto text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-2">
                <span className="flex items-center gap-2 text-wm-muted">
                  <Pill tone="blue">{i.quantity}×</Pill>
                  <span className="line-clamp-1">{i.name}</span>
                </span>
                <span className="font-semibold">{money(i.unitPrice * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-wm-line pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-wm-muted">Subtotal</dt>
              <dd className="font-semibold">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-wm-muted">Delivery</dt>
              <dd className="font-semibold">{money(deliveryFee)}</dd>
            </div>
          </dl>
          <div className="mt-3 flex justify-between border-t border-wm-line pt-3">
            <span className="font-bold">Total</span>
            <span className="text-xl font-extrabold">{money(total)}</span>
          </div>
          <Button full size="lg" className="mt-4" type="submit" disabled={!canPlace}>
            Pay {money(total)}
          </Button>
        </div>
      </aside>
    </form>
  );
}
