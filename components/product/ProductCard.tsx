'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/products';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';

// ─── Heart icon ──────────────────────────────────────────────────────────────
function HeartIcon({ filled }: { filled: boolean }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={1.5}
            className="w-5 h-5"
            aria-hidden="true"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
        </svg>
    );
}

// ─── Quick add size selector ──────────────────────────────────────────────────
function SizeSelector({
    sizes,
    selected,
    onSelect,
}: {
    sizes: string[];
    selected: string;
    onSelect: (s: string) => void;
}) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {sizes.map(s => (
                <button
                    key={s}
                    onClick={e => { e.preventDefault(); onSelect(s); }}
                    className={`px-2.5 py-1 text-xs rounded border transition-colors duration-150 ${selected === s
                            ? 'bg-[var(--color-plum)] text-white border-[var(--color-plum)]'
                            : 'border-[var(--color-taupe)] text-[var(--color-plum)] hover:border-[var(--color-plum)]'
                        }`}
                    aria-pressed={selected === s}
                    aria-label={`Select size ${s}`}
                >
                    {s}
                </button>
            ))}
        </div>
    );
}

// ─── ProductCard ──────────────────────────────────────────────────────────────
interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCartStore();
    const { toggle, isWishlisted } = useWishlistStore();
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [showSizes, setShowSizes] = useState(false);
    const [added, setAdded] = useState(false);

    const wishlisted = isWishlisted(product.id);
    const primaryImage = product.images[0];
    const hoverImage = product.images[1] ?? product.images[0];
    const discountPct = product.comparePrice
        ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
        : null;

    function handleAddToCart(e: React.MouseEvent) {
        e.preventDefault();
        if (!product.inStock) return;
        addItem(product, selectedSize, product.colors[0].name);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    }

    function handleWishlist(e: React.MouseEvent) {
        e.preventDefault();
        toggle(product.id);
    }

    return (
        <Link
            href={`/product/${product.slug}`}
            className="group relative block rounded-[var(--radius-card)] overflow-hidden bg-[var(--color-blush)] focus-visible:ring-2 focus-visible:ring-[var(--color-rose)] focus-visible:outline-none"
            aria-label={`View ${product.name}`}
        >
            {/* ── Image container ── */}
            <div className="relative aspect-[4/5] overflow-hidden">
                {/* Primary image */}
                <Image
                    src={primaryImage}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover product-card-img-primary"
                    loading="lazy"
                />
                {/* Hover image */}
                <Image
                    src={hoverImage}
                    alt={`${product.name} — alternate view`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover product-card-img-hover"
                    loading="lazy"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    {!product.inStock && (
                        <span className="bg-[var(--color-taupe)] text-white text-[10px] font-body px-2 py-0.5 rounded">
                            Sold Out
                        </span>
                    )}
                    {discountPct && product.inStock && (
                        <span className="bg-[var(--color-rose)] text-white text-[10px] font-body px-2 py-0.5 rounded">
                            {discountPct}% Off
                        </span>
                    )}
                    {product.featured && product.inStock && (
                        <span className="bg-[var(--color-plum)] text-white text-[10px] font-body px-2 py-0.5 rounded">
                            New
                        </span>
                    )}
                </div>

                {/* Wishlist button */}
                <button
                    onClick={handleWishlist}
                    className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 ${wishlisted
                            ? 'text-[var(--color-rose)] bg-white/90'
                            : 'text-[var(--color-plum)] bg-white/70 opacity-0 group-hover:opacity-100'
                        }`}
                    aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                    aria-pressed={wishlisted}
                >
                    <HeartIcon filled={wishlisted} />
                </button>

                {/* Quick-add overlay */}
                {product.inStock && (
                    <div className="absolute bottom-0 inset-x-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-white/95 backdrop-blur-sm px-3 pb-3 pt-2.5">
                        {product.sizes.length > 1 && product.sizes[0] !== 'One Size' ? (
                            <>
                                {!showSizes ? (
                                    <button
                                        onClick={e => { e.preventDefault(); setShowSizes(true); }}
                                        className="w-full py-2 text-xs font-body text-[var(--color-plum)] border border-[var(--color-plum)] rounded transition-colors hover:bg-[var(--color-plum)] hover:text-white"
                                    >
                                        Quick Add — Select Size
                                    </button>
                                ) : (
                                    <div className="space-y-2">
                                        <SizeSelector sizes={product.sizes} selected={selectedSize} onSelect={setSelectedSize} />
                                        <button
                                            onClick={handleAddToCart}
                                            className="w-full py-2 text-xs font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                                        >
                                            {added ? '✓ Added!' : `Add ${selectedSize}`}
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <button
                                onClick={handleAddToCart}
                                className="w-full py-2 text-xs font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                            >
                                {added ? '✓ Added to Cart!' : 'Quick Add'}
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* ── Info ── */}
            <div className="p-3">
                <p className="text-[10px] text-[var(--color-taupe)] uppercase tracking-widest font-body mb-0.5">
                    {product.subcategory?.replace('-', ' ') ?? product.category}
                </p>
                <h3 className="font-display text-[var(--color-plum)] text-base leading-snug mb-1 group-hover:text-[var(--color-rose)] transition-colors duration-200">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="font-body text-[var(--color-charcoal)] text-sm font-medium">
                        {formatPrice(product.price)}
                    </span>
                    {product.comparePrice && (
                        <span className="font-body text-[var(--color-taupe)] text-xs line-through">
                            {formatPrice(product.comparePrice)}
                        </span>
                    )}
                </div>
                {/* Color swatches */}
                {product.colors.length > 1 && (
                    <div className="flex gap-1 mt-2">
                        {product.colors.map(c => (
                            <span
                                key={c.name}
                                title={c.name}
                                className="w-3 h-3 rounded-full border border-[var(--color-taupe)]"
                                style={{ backgroundColor: c.hex }}
                                aria-label={c.name}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Skeleton shimmer (hidden by default — use with loading state) */}
        </Link>
    );
}
