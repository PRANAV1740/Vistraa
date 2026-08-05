'use client';
import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Product, ProductFilters, SortOption, ProductCategory } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';
import { getAllProducts, filterAndSort } from '@/lib/products';

const CATEGORIES: { value: ProductCategory; label: string }[] = [
    { value: 'new-in', label: 'New In' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'accessories', label: 'Accessories' },
];
const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'One Size'];
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-asc', label: 'Price: Low → High' },
    { value: 'price-desc', label: 'Price: High → Low' },
];

interface FilterSidebarProps {
    filters: ProductFilters;
    sort: SortOption;
    onFilterChange: (f: ProductFilters) => void;
    onSortChange: (s: SortOption) => void;
    onClose?: () => void;
}

function FilterSidebar({ filters, sort, onFilterChange, onSortChange, onClose }: FilterSidebarProps) {
    function toggleSize(size: string) {
        const current = filters.sizes ?? [];
        const next = current.includes(size) ? current.filter(s => s !== size) : [...current, size];
        onFilterChange({ ...filters, sizes: next });
    }

    return (
        <div className="space-y-8">
            <div>
                <h3 className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[var(--color-taupe)] mb-3">Sort</h3>
                <div className="space-y-1.5">
                    {SORT_OPTIONS.map(opt => (
                        <button key={opt.value} onClick={() => { onSortChange(opt.value); onClose?.(); }}
                            className={`block w-full text-left px-0 py-1 font-body text-sm transition-colors ${sort === opt.value ? 'text-[var(--color-plum)] font-medium' : 'text-[var(--color-taupe)] hover:text-[var(--color-plum)]'}`}>
                            {sort === opt.value && <span className="mr-2">·</span>}{opt.label}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[var(--color-taupe)] mb-3">Category</h3>
                <div className="space-y-1.5">
                    <button onClick={() => { onFilterChange({ ...filters, category: undefined }); onClose?.(); }}
                        className={`block w-full text-left py-1 font-body text-sm transition-colors ${!filters.category ? 'text-[var(--color-plum)] font-medium' : 'text-[var(--color-taupe)] hover:text-[var(--color-plum)]'}`}>
                        {!filters.category && <span className="mr-2">·</span>}All
                    </button>
                    {CATEGORIES.map(cat => (
                        <button key={cat.value} onClick={() => { onFilterChange({ ...filters, category: cat.value }); onClose?.(); }}
                            className={`block w-full text-left py-1 font-body text-sm transition-colors ${filters.category === cat.value ? 'text-[var(--color-plum)] font-medium' : 'text-[var(--color-taupe)] hover:text-[var(--color-plum)]'}`}>
                            {filters.category === cat.value && <span className="mr-2">·</span>}{cat.label}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[var(--color-taupe)] mb-3">Price</h3>
                <div className="space-y-2">
                    {[
                        { label: 'Under ₹1,500', min: 0, max: 1500 },
                        { label: '₹1,500 – ₹3,000', min: 1500, max: 3000 },
                        { label: '₹3,000 – ₹5,000', min: 3000, max: 5000 },
                        { label: 'Above ₹5,000', min: 5000, max: 99999 },
                    ].map(range => {
                        const active = filters.minPrice === range.min && filters.maxPrice === range.max;
                        return (
                            <button key={range.label}
                                onClick={() => { onFilterChange({ ...filters, minPrice: active ? undefined : range.min, maxPrice: active ? undefined : range.max }); onClose?.(); }}
                                className={`block w-full text-left py-1 font-body text-sm transition-colors ${active ? 'text-[var(--color-plum)] font-medium' : 'text-[var(--color-taupe)] hover:text-[var(--color-plum)]'}`}>
                                {active && <span className="mr-2">·</span>}{range.label}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div>
                <h3 className="font-body text-xs font-medium tracking-[0.15em] uppercase text-[var(--color-taupe)] mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                    {ALL_SIZES.map(size => {
                        const active = (filters.sizes ?? []).includes(size);
                        return (
                            <button key={size} onClick={() => toggleSize(size)} aria-pressed={active}
                                className={`px-3 py-1.5 text-xs font-body rounded border transition-colors ${active ? 'bg-[var(--color-plum)] text-white border-[var(--color-plum)]' : 'border-[var(--color-taupe)] text-[var(--color-taupe)] hover:border-[var(--color-plum)] hover:text-[var(--color-plum)]'}`}>
                                {size}
                            </button>
                        );
                    })}
                </div>
            </div>
            <button onClick={() => { onFilterChange({}); onSortChange('featured'); onClose?.(); }}
                className="text-xs font-body text-[var(--color-taupe)] underline hover:text-[var(--color-rose)] transition-colors">
                Clear all filters
            </button>
        </div>
    );
}

export default function ShopContent() {
    const searchParams = useSearchParams();
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [filtered, setFiltered] = useState<Product[]>([]);
    const [filters, setFilters] = useState<ProductFilters>({});
    const [sort, setSort] = useState<SortOption>('featured');
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        getAllProducts().then(products => {
            setAllProducts(products);
            const cat = searchParams.get('category') as ProductCategory | null;
            const initialFilters: ProductFilters = cat ? { category: cat } : {};
            setFilters(initialFilters);
            setFiltered(filterAndSort(products, initialFilters, 'featured'));
        });
    }, [searchParams]);

    const applyFilters = useCallback((f: ProductFilters, s: SortOption) => {
        setFiltered(filterAndSort(allProducts, f, s));
    }, [allProducts]);

    function handleFilterChange(f: ProductFilters) { setFilters(f); applyFilters(f, sort); }
    function handleSortChange(s: SortOption) { setSort(s); applyFilters(filters, s); }

    const activeCategoryLabel = filters.category
        ? CATEGORIES.find(c => c.value === filters.category)?.label ?? 'Products'
        : 'All Products';

    return (
        <div className="bg-[var(--color-cream)] min-h-screen">
            <div className="bg-[var(--color-blush)] py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-2">Shop</p>
                    <h1 className="font-display text-4xl sm:text-5xl text-[var(--color-plum)]">{activeCategoryLabel}</h1>
                    <p className="font-body text-sm text-[var(--color-taupe)] mt-3">{filtered.length} piece{filtered.length !== 1 ? 's' : ''}</p>
                </div>
            </div>

            {/* Category pills */}
            <div className="border-b border-[var(--color-blush)] sticky top-[92px] z-30 bg-[var(--color-cream)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 py-3 overflow-x-auto no-scrollbar">
                        <button onClick={() => handleFilterChange({ ...filters, category: undefined })}
                            className={`flex-shrink-0 px-4 py-1.5 text-xs font-body rounded-full border transition-colors ${!filters.category ? 'bg-[var(--color-plum)] text-white border-[var(--color-plum)]' : 'border-[var(--color-taupe)] text-[var(--color-taupe)] hover:border-[var(--color-plum)]'}`}>
                            All
                        </button>
                        {CATEGORIES.map(cat => (
                            <button key={cat.value} onClick={() => handleFilterChange({ ...filters, category: cat.value })}
                                className={`flex-shrink-0 px-4 py-1.5 text-xs font-body rounded-full border transition-colors ${filters.category === cat.value ? 'bg-[var(--color-plum)] text-white border-[var(--color-plum)]' : 'border-[var(--color-taupe)] text-[var(--color-taupe)] hover:border-[var(--color-plum)]'}`}>
                                {cat.label}
                            </button>
                        ))}
                        <div className="ml-auto flex-shrink-0">
                            <button onClick={() => setDrawerOpen(true)} className="flex items-center gap-1.5 text-xs font-body text-[var(--color-plum)] lg:hidden">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                                </svg>
                                Filter &amp; Sort
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-10">
                    <aside className="hidden lg:block" aria-label="Filters">
                        <div className="sticky top-[148px]">
                            <FilterSidebar filters={filters} sort={sort} onFilterChange={handleFilterChange} onSortChange={handleSortChange} />
                        </div>
                    </aside>
                    <main aria-label="Product grid">
                        {filtered.length === 0 ? (
                            <div className="text-center py-24">
                                <p className="font-display text-3xl text-[var(--color-taupe)] mb-4">No pieces found</p>
                                <p className="font-body text-sm text-[var(--color-taupe)] mb-6">Try adjusting your filters.</p>
                                <button onClick={() => handleFilterChange({})} className="inline-block px-6 py-2.5 text-sm font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors">Clear Filters</button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                                {filtered.map(product => <ProductCard key={product.id} product={product} />)}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Mobile filter drawer */}
            {drawerOpen && (
                <>
                    <div className="fixed inset-0 bg-[var(--color-charcoal)]/40 z-50 lg:hidden" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
                    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-cream)] rounded-t-2xl px-6 pb-8 pt-4 max-h-[80vh] overflow-y-auto no-scrollbar lg:hidden" role="dialog" aria-modal="true" aria-label="Filter drawer">
                        <div className="w-10 h-1 bg-[var(--color-taupe)]/40 rounded-full mx-auto mb-6" />
                        <FilterSidebar filters={filters} sort={sort} onFilterChange={handleFilterChange} onSortChange={handleSortChange} onClose={() => setDrawerOpen(false)} />
                    </div>
                </>
            )}
        </div>
    );
}
