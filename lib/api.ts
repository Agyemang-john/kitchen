// REST client for the storefront.
//
// Two modes:
//   • MOCK (default) — serves bundled data from lib/mockData.ts so the whole
//     site runs as a self-contained prototype with NO backend. Perfect for
//     hosting just the frontend (e.g. a client pitch).
//   • LIVE — talks to the Django API. Enable by setting in .env.local:
//         NEXT_PUBLIC_USE_MOCK=false
//
import type {
  Category,
  GroceryProduct,
  Meal,
  Paginated,
  RecipePackage,
} from "./types";
import {
  buildTree,
  CATEGORIES,
  filterGrocery,
  GROCERY,
  MEALS,
  paginate,
  RECIPES,
  ZONES,
} from "./mockData";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

type Zone = { id: number; name: string; fee: string };

interface StoreApi {
  meals(q?: string): Promise<Paginated<Meal>>;
  meal(slug: string): Promise<Meal>;
  recipes(q?: string): Promise<Paginated<RecipePackage>>;
  recipe(slug: string): Promise<RecipePackage>;
  grocery(q?: string): Promise<Paginated<GroceryProduct>>;
  groceryItem(slug: string): Promise<GroceryProduct>;
  categories(section: string): Promise<Paginated<Category>>;
  categoryTree(section: string): Promise<Category[]>;
  deliveryZones(): Promise<Paginated<Zone>>;
  login(email: string, password: string): Promise<{ access: string; refresh: string }>;
  register(payload: Record<string, unknown>): Promise<unknown>;
  checkout(payload: Record<string, unknown>): Promise<unknown>;
  myOrders(): Promise<Paginated<unknown>>;
}

// --------------------------------------------------------------------------- //
// Live transport
// --------------------------------------------------------------------------- //
function authHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = window.localStorage.getItem("nm_access");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

// --------------------------------------------------------------------------- //
// Mock transport (resolves bundled data)
// --------------------------------------------------------------------------- //
const delay = <T>(value: T): Promise<T> => Promise.resolve(value);

function findOr404<T>(item: T | undefined): Promise<T> {
  if (!item) return Promise.reject(new Error("Not found"));
  return Promise.resolve(item);
}

const mockApi: StoreApi = {
  meals: () => delay(paginate(MEALS)),
  meal: (slug: string) => findOr404(MEALS.find((m) => m.slug === slug)),
  recipes: () => delay(paginate(RECIPES)),
  recipe: (slug: string) => findOr404(RECIPES.find((r) => r.slug === slug)),
  grocery: (q = "") => delay(paginate(filterGrocery(q))),
  groceryItem: (slug: string) => findOr404(GROCERY.find((g) => g.slug === slug)),
  categories: (section: string) =>
    delay(paginate(CATEGORIES.filter((c) => c.section === section))),
  categoryTree: (section: string) => delay(buildTree(section)),
  deliveryZones: () => delay(paginate(ZONES)),
  login: () => Promise.reject(new Error("Auth is disabled in the prototype")),
  register: () => Promise.reject(new Error("Auth is disabled in the prototype")),
  checkout: () => Promise.reject(new Error("Checkout is simulated in the prototype")),
  myOrders: () => delay(paginate([])),
};

const liveApi: StoreApi = {
  meals: (q = "") => request<Paginated<Meal>>(`/catalog/meals/${q}`),
  meal: (slug: string) => request<Meal>(`/catalog/meals/${slug}/`),
  recipes: (q = "") => request<Paginated<RecipePackage>>(`/catalog/recipes/${q}`),
  recipe: (slug: string) => request<RecipePackage>(`/catalog/recipes/${slug}/`),
  grocery: (q = "") => request<Paginated<GroceryProduct>>(`/catalog/grocery/${q}`),
  groceryItem: (slug: string) => request<GroceryProduct>(`/catalog/grocery/${slug}/`),
  categories: (section: string) =>
    request<Paginated<Category>>(`/catalog/categories/?section=${section}`),
  categoryTree: (section: string) =>
    request<Category[]>(`/catalog/categories/tree/?section=${section}`),
  deliveryZones: () =>
    request<Paginated<{ id: number; name: string; fee: string }>>(`/deliveries/zones/`),
  login: (email: string, password: string) =>
    request<{ access: string; refresh: string }>(`/auth/token/`, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (payload: Record<string, unknown>) =>
    request(`/auth/register/`, { method: "POST", body: JSON.stringify(payload) }),
  checkout: (payload: Record<string, unknown>) =>
    request(`/orders/checkout/`, { method: "POST", body: JSON.stringify(payload) }),
  myOrders: () => request<Paginated<unknown>>(`/orders/`),
};

export const api: StoreApi = USE_MOCK ? mockApi : liveApi;
export { BASE as API_BASE, USE_MOCK };
