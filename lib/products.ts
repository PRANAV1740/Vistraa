// ─── Vistraa Data API Layer ─────────────────────────────────────────────────
// All UI components import from here — never from lib/data/products.ts directly.
// Swap this file's implementation (or lib/api.ts) to connect a real backend.
//
// TODO: When integrating a CMS/backend, create lib/api.ts with the same
//       function signatures and update the imports below.

import type { Product, ProductCategory, ProductFilters, SortOption } from '@/types/product';
import { PRODUCTS } from '@/lib/data/products';

// ── Getters ──────────────────────────────────────────────────────────────────

export async function getAllProducts(): Promise<Product[]> {
    // TODO (api.ts): return await fetch('/api/products').then(r => r.json())
    return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
    // TODO (api.ts): return await fetch(`/api/products/${slug}`).then(r => r.json())
    return PRODUCTS.find(p => p.slug === slug);
}

export async function getProductsByCategory(category: ProductCategory): Promise<Product[]> {
    // TODO (api.ts): return await fetch(`/api/products?category=${category}`).then(r => r.json())
    return PRODUCTS.filter(p => p.category === category);
}

export async function getFeaturedProducts(): Promise<Product[]> {
    return PRODUCTS.filter(p => p.featured);
}

// ── Filter + Sort (client-side for static seed data) ─────────────────────────

export function filterAndSort(
    products: Product[],
    filters: ProductFilters = {},
    sort: SortOption = 'featured',
): Product[] {
    let result = [...products];

    if (filters.category) {
        result = result.filter(p => p.category === filters.category);
    }
    if (filters.subcategory) {
        result = result.filter(p => p.subcategory === filters.subcategory);
    }
    if (filters.minPrice !== undefined) {
        result = result.filter(p => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
        result = result.filter(p => p.price <= filters.maxPrice!);
    }
    if (filters.sizes && filters.sizes.length > 0) {
        result = result.filter(p => p.sizes.some(s => filters.sizes!.includes(s)));
    }
    if (filters.inStock) {
        result = result.filter(p => p.inStock);
    }

    switch (sort) {
        case 'price-asc':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // With real data, sort by createdAt. For seed, reverse array order.
            result.reverse();
            break;
        case 'featured':
        default:
            result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            break;
    }

    return result;
}

// ── Formatting helpers ────────────────────────────────────────────────────────

export function formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}
