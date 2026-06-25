// Generates clean, offline SVG product images into /public/img so the
// prototype's galleries + zoom work with no backend and no external CDN.
// Run:  node scripts/gen-placeholder-images.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../public/img");
mkdirSync(OUT, { recursive: true });

// slug → emoji + label + hue (must match the slugs in lib/mockData.ts)
const items = [
  ["frytol-cooking-oil-1l", "🛢️", "Frytol Cooking Oil", 40],
  ["sunseed-cooking-oil-1l", "🌻", "Sunseed Cooking Oil", 48],
  ["fresh-tomatoes", "🍅", "Fresh Tomatoes", 4],
  ["onions", "🧅", "Onions", 35],
  ["fresh-pepper", "🌶️", "Fresh Pepper", 0],
  ["kontomire-cocoyam-leaves", "🥬", "Kontomire Leaves", 110],
  ["eggs-crate-of-30", "🥚", "Eggs · Crate of 30", 45],
  ["smoked-fish", "🐟", "Smoked Fish", 200],
  ["fresh-beef", "🥩", "Fresh Beef", 352],
  ["gino-tomato-paste", "🥫", "Gino Tomato Paste", 10],
  ["perfumed-rice-5kg", "🍚", "Perfumed Rice 5kg", 50],
  ["ripe-bananas", "🍌", "Ripe Bananas", 50],
  ["bottled-water-pack-of-12", "💧", "Bottled Water", 200],
  ["dishwashing-liquid-1l", "🧽", "Dishwashing Liquid", 160],
  ["banku-with-tilapia", "🍲", "Banku with Tilapia", 28],
  ["jollof-rice", "🍛", "Jollof Rice", 18],
  ["kontomire-stew", "🥘", "Kontomire Stew", 120],

  // --- extra grocery ---
  ["groundnut-paste", "🥜", "Groundnut Paste", 34],
  ["palm-nut-cream-tin", "🥫", "Palm Nut Cream", 16],
  ["ginger", "🫚", "Ginger", 38],
  ["garlic", "🧄", "Garlic", 50],
  ["okro", "🥒", "Okro (Okra)", 95],
  ["garden-eggs", "🍆", "Garden Eggs", 280],
  ["carrots", "🥕", "Carrots", 30],
  ["mixed-vegetables", "🥗", "Mixed Vegetables", 110],
  ["whole-chicken", "🍗", "Whole Chicken", 35],
  ["goat-meat", "🥩", "Goat Meat", 352],
  ["spring-onion", "🧅", "Spring Onion", 95],
  ["curry-powder", "🍛", "Curry Powder", 40],
  ["salt", "🧂", "Salt", 205],
  ["seasoning-cubes", "🧆", "Seasoning Cubes", 42],
  ["plantain", "🍌", "Plantain", 50],
  ["gari", "🌾", "Gari", 46],

  // --- extra meals (Cook For Me) ---
  ["waakye", "🍛", "Waakye", 25],
  ["fufu-with-light-soup", "🍲", "Fufu & Light Soup", 12],
  ["kenkey-with-fish", "🐟", "Kenkey with Fish", 32],
  ["fried-rice-with-chicken", "🍛", "Fried Rice", 42],
  ["red-red", "🫘", "Red Red & Plantain", 15],
  ["yam-with-garden-egg-stew", "🍠", "Yam & Garden Egg Stew", 33],

  // --- extra recipe packs (Get My Ingredients) ---
  ["groundnut-soup", "🥜", "Groundnut Soup", 30],
  ["palm-nut-soup", "🍲", "Palm Nut Soup", 14],
  ["light-soup", "🍲", "Light Soup", 6],
  ["okro-stew", "🥘", "Okro Stew", 100],
];

const variants = [
  { l1: 90, l2: 74 },
  { l1: 82, l2: 64 },
  { l1: 94, l2: 80 },
];

function wrap(label) {
  if (label.length <= 16) return [label];
  const words = label.split(" ");
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

function svg(emoji, label, hue, v) {
  const { l1, l2 } = variants[v];
  const lines = wrap(label);
  const labelTspans = lines
    .map(
      (line, i) =>
        `<tspan x="300" dy="${i === 0 ? 0 : 34}">${line.replace(/&/g, "&amp;")}</tspan>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 70% ${l1}%)"/>
      <stop offset="1" stop-color="hsl(${hue} 62% ${l2}%)"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <circle cx="300" cy="250" r="150" fill="rgba(255,255,255,0.45)"/>
  <text x="300" y="250" font-size="170" text-anchor="middle" dominant-baseline="central">${emoji}</text>
  <rect x="60" y="470" width="480" height="86" rx="16" fill="rgba(0,30,96,0.82)"/>
  <text x="300" y="${lines.length > 1 ? 500 : 520}" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#ffffff" text-anchor="middle">${labelTspans}</text>
  <text x="300" y="588" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="rgba(0,30,96,0.65)" text-anchor="middle">Ella's Kitchen</text>
</svg>`;
}

let count = 0;
for (const [slug, emoji, label, hue] of items) {
  for (let v = 0; v < 3; v++) {
    writeFileSync(resolve(OUT, `${slug}-${v + 1}.svg`), svg(emoji, label, hue, v));
    count++;
  }
}
console.log(`Generated ${count} images into public/img`);
