import Link from "next/link";
import SearchBar from "@/components/layout/SearchBar";
import Button from "@/components/ui/Button";

const quickLinks = [
  { href: "/meals", emoji: "🍲", label: "Cook For Me" },
  { href: "/recipes", emoji: "🧺", label: "Get My Ingredients" },
  { href: "/grocery", emoji: "🛒", label: "Supermarket" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:py-24">
      <p className="text-7xl">🧺</p>
      <p className="mt-5 text-sm font-bold uppercase tracking-wide text-wm-blue">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-wm-ink sm:text-4xl">
        We can&apos;t find that page
      </h1>
      <p className="mx-auto mt-3 max-w-md text-wm-muted">
        The page may have moved, sold out, or never existed. Try a search, or head
        back to the kitchen.
      </p>

      <div className="mx-auto mt-6 max-w-md">
        <SearchBar />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button size="lg">Back to home</Button>
        </Link>
        <Link href="/grocery">
          <Button size="lg" variant="outline">
            Shop the supermarket
          </Button>
        </Link>
      </div>

      <div className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-3">
        {quickLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-card border border-wm-line bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-3xl">{l.emoji}</div>
            <div className="mt-2 text-sm font-semibold text-wm-ink">{l.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
