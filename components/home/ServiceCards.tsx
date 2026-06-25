import Link from "next/link";

const services = [
  {
    href: "/meals",
    emoji: "🍲",
    title: "Cook For Me",
    body: "Pick a dish, customise it — banku balls, fish type, spice — and we cook it fresh.",
    cta: "See the menu",
  },
  {
    href: "/recipes",
    emoji: "🧺",
    title: "Get My Ingredients",
    body: "Choose a recipe like Kontomire Stew, tweak the list, and we shop it for you.",
    cta: "Build a pack",
  },
  {
    href: "/grocery",
    emoji: "🛒",
    title: "Supermarket",
    body: "Browse aisles, filter by brand and price, add anything to the same basket.",
    cta: "Start shopping",
  },
];

export default function ServiceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {services.map((s) => (
        <Link
          key={s.href}
          href={s.href}
          className="group rounded-card border border-wm-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <span className="text-4xl">{s.emoji}</span>
          <h3 className="mt-3 text-lg font-extrabold text-wm-ink">{s.title}</h3>
          <p className="mt-1 text-sm text-wm-muted">{s.body}</p>
          <span className="mt-4 inline-block text-sm font-bold text-wm-blue group-hover:underline">
            {s.cta} →
          </span>
        </Link>
      ))}
    </div>
  );
}
