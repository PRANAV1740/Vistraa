// ─── Vistraa Product Data Types ────────────────────────────────────────────
export type ProductCategory = 'clothing' | 'accessories' | 'new-in';

export type ProductSubcategory =
  | 'dresses'
  | 'tops'
  | 'co-ords'
  | 'trousers'
  | 'skirts'
  | 'bags'
  | 'jewellery'
  | 'hair-accessories'
  | 'scarves';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;             // INR
  comparePrice?: number;     // Strike-through price for sale items
  images: string[];          // images[0] = primary, images[1] = hover
  category: ProductCategory;
  subcategory?: ProductSubcategory;
  sizes: string[];           // e.g. ['XS', 'S', 'M', 'L', 'XL'] or ['One Size']
  colors: ProductColor[];
  description: string;
  shortDescription: string;
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
  material?: string;
  careInstructions?: string;
}

// ─── Cart & Wishlist ────────────────────────────────────────────────────────
export interface CartItem {
  product: Product;
  size: string;
  color: string;        // color name
  quantity: number;
}

// ─── Filter & Sort ──────────────────────────────────────────────────────────
export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest';

export interface ProductFilters {
  category?: ProductCategory;
  subcategory?: ProductSubcategory;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  inStock?: boolean;
}
