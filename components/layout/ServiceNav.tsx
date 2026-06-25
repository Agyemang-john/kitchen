"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/meals", label: "🍲 Cook For Me", desc: "Ready-made meals" },
  { href: "/recipes", label: "🧺 Get My Ingredients", desc: "Recipe packages" },
  { href: "/grocery", label: "🛒 Supermarket", desc: "Browse groceries" },
];

export default function ServiceNav() {
  const pathname = usePathname();
  return (
    <div className="bg-wm-blue-dark">
      <div className="mx-auto flex max-w-7xl items-stretch gap-1 overflow-x-auto px-2 text-sm">
        {links.map((l) => {
          const active = pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-2.5 font-semibold text-white transition ${
                active ? "bg-white/15" : "hover:bg-white/10"
              }`}
            >
              <span>{l.label}</span>
              <span className="hidden text-xs font-normal text-white/70 lg:inline">
                · {l.desc}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
