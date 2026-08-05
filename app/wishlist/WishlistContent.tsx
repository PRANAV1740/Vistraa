'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useWishlistStore } from '@/store/wishlist';
import { useCartStore } from '@/store/cart';
import { PRODUCTS } from '@/lib/data/products';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/products';

function HeartFilledIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
    );
}

export default function WishlistContent() {
    const { ids, toggle } = useWishlistStore();
    const { addItem } = useCartStore();

    const wishlistProducts: Product[] = PRODUCTS.filter(p => ids.includes(p.id));

    function handleMoveToCart(product: Product) {
        addItem(product, product.sizes[0], product.colors[0].name);
        toggle(product.id); // remove from wishlist
    }

    return (
        <div className="bg-[var(--color-cream)] min-h-screen">
            {/* Header */}
            <div className="bg-[var(--color-blush)] py-12 text-center">
                <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-2">Saved pieces</p>
                <h1 className="font-display text-4xl text-[var(--color-plum)]">
                    My Wishlist {ids.length > 0 && <span className="text-xl font-body text-[var(--color-taupe)]">({ids.length})</span>}
                </h1>
            </div>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {wishlistProducts.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-blush)] mb-6">
                            <HeartFilledIcon />
                        </div>
                        <p className="font-display text-3xl text-[var(--color-taupe)] mb-4">Your wishlist is empty</p>
                        <p className="font-body text-sm text-[var(--color-taupe)] mb-8">
                            Save pieces you love by tapping the heart on any product.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-block px-8 py-3.5 font-body text-sm bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                        >
                            Discover Pieces
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlistProducts.map(product => (
                            <article
                                key={product.id}
                                className="bg-white rounded-[var(--radius-card)] overflow-hidden shadow-sm group"
                            >
                                {/* Image */}
                                <Link
                                    href={`/product/${product.slug}`}
                                    className="relative block aspect-[4/5] overflow-hidden"
                                    aria-label={`View ${product.name}`}
                                >
                                    <Image
                                        src={product.images[0]}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                </Link>

                                {/* Details */}
                                <div className="p-5">
                                    <div className="flex justify-between items-start gap-2 mb-1">
                                        <Link
                                            href={`/product/${product.slug}`}
                                            className="font-display text-lg text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors leading-snug"
                                        >
                                            {product.name}
                                        </Link>
                                        <button
                                            onClick={() => toggle(product.id)}
                                            className="text-[var(--color-rose)] hover:text-[var(--color-taupe)] transition-colors p-1 flex-shrink-0"
                                            aria-label={`Remove ${product.name} from wishlist`}
                                        >
                                            <HeartFilledIcon />
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="font-body text-sm font-medium text-[var(--color-charcoal)]">
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.comparePrice && (
                                            <span className="font-body text-xs text-[var(--color-taupe)] line-through">
                                                {formatPrice(product.comparePrice)}
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <button
                                            onClick={() => handleMoveToCart(product)}
                                            disabled={!product.inStock}
                                            className="flex-1 py-2.5 text-xs font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            aria-label={`Move ${product.name} to cart`}
                                        >
                                            {product.inStock ? 'Move to Cart' : 'Sold Out'}
                                        </button>
                                        <button
                                            onClick={() => toggle(product.id)}
                                            className="flex-1 py-2.5 text-xs font-body border border-[var(--color-taupe)] text-[var(--color-taupe)] rounded hover:border-[var(--color-rose)] hover:text-[var(--color-rose)] transition-colors"
                                            aria-label={`Remove ${product.name} from wishlist`}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
