// Shared API types — mirror the Django REST serializers.

export interface Category {
  id: number;
  section: "meal" | "recipe" | "grocery";
  name: string;
  slug: string;
  parent: number | null;
  icon: string;
  description: string;
  children?: Category[];
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
}

/* ---- Meals ---- */
export interface CustomizationOption {
  id: number;
  name: string;
  price: string;
  pricing: "unit" | "weight";
  measure_unit: string; // pcs, kg, plate…
  measure_step: string; // stepper increment
  min_quantity: string;
  max_quantity: string;
  default_quantity: string;
  is_default: boolean;
  is_available: boolean;
}

export interface CustomizationGroup {
  id: number;
  name: string;
  helptext: string;
  select_type: "single" | "multiple" | "quantity";
  is_required: boolean;
  min_select: number;
  max_select: number;
  options: CustomizationOption[];
}

export interface Meal {
  id: number;
  name: string;
  slug: string;
  main_image: string | null;
  gallery?: string[];
  base_price: string;
  prep_minutes: number;
  is_available: boolean;
  category: number;
  category_name: string;
  description?: string;
  customization_groups?: CustomizationGroup[];
}

/* ---- Grocery ---- */
export interface GroceryProduct {
  id: number;
  name: string;
  slug: string;
  description: string;
  main_image: string | null;
  gallery?: string[];
  price: string;
  compare_at_price: string | null;
  unit: string;
  stock: number;
  in_stock: boolean;
  brand: number | null;
  brand_name: string | null;
  category: number;
  category_name: string;
}

/* ---- Recipe packages ---- */
export interface RecipeIngredient {
  id: number;
  product: GroceryProduct;
  default_quantity: string;
  is_optional: boolean;
  is_removable: boolean;
  alternatives: GroceryProduct[];
}

export interface RecipePackage {
  id: number;
  name: string;
  slug: string;
  main_image: string | null;
  gallery?: string[];
  serves: number;
  is_active: boolean;
  category: number;
  category_name: string;
  description?: string;
  ingredients?: RecipeIngredient[];
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
