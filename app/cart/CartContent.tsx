'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/products';
import { PRODUCTS } from '@/lib/data/products';
import ProductCard from '@/components/product/ProductCard';

function TrashIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
    );
}

export default function CartContent() {
    const { items, removeItem, updateQuantity, subtotal, itemCount, clearCart } = useCartStore();
    const count = itemCount();
    const total = subtotal();

    // Show "you may also like" — products not in cart
    const cartIds = new Set(items.map(i => i.product.id));
    const suggestions = PRODUCTS.filter(p => !cartIds.has(p.id)).slice(0, 4);

    return (
        <div className="bg-[var(--color-cream)] min-h-screen">
            {/* Header */}
            <div className="bg-[var(--color-blush)] py-12 text-center">
                <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-2">Your bag</p>
                <h1 className="font-display text-4xl text-[var(--color-plum)]">
                    Shopping Cart {count > 0 && <span className="text-xl font-body text-[var(--color-taupe)]">({count})</span>}
                </h1>
            </div>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {items.length === 0 ? (
                    <div className="text-center py-24">
                        <p className="font-display text-4xl text-[var(--color-taupe)] mb-4">Your bag is empty</p>
                        <p className="font-body text-sm text-[var(--color-taupe)] mb-8">
                            Discover pieces that speak to you.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-block px-8 py-3.5 font-body text-sm bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                        >
                            Shop the Collection
                        </Link>
                    </div>
                ) : (
                    <div className="lg:grid lg:grid-cols-[1fr_360px] lg:gap-10">
                        {/* ── Items ── */}
                        <div>
                            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--color-blush)]">
                                <h2 className="font-display text-xl text-[var(--color-plum)]">Items in Your Bag</h2>
                                <button
                                    onClick={clearCart}
                                    className="font-body text-xs text-[var(--color-taupe)] underline hover:text-[var(--color-rose)] transition-colors"
                                >
                                    Clear cart
                                </button>
                            </div>

                            <div className="space-y-6">
                                {items.map(item => (
                                    <div
                                        key={`${item.product.id}-${item.size}-${item.color}`}
                                        className="flex gap-5 pb-6 border-b border-[var(--color-blush)] last:border-0"
                                    >
                                        {/* Image */}
                                        <Link
                                            href={`/product/${item.product.slug}`}
                                            className="relative w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-[var(--color-blush)]"
                                        >
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                                sizes="96px"
                                            />
                                        </Link>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start gap-2">
                                                <div>
                                                    <Link
                                                        href={`/product/${item.product.slug}`}
                                                        className="font-display text-lg text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    <p className="font-body text-xs text-[var(--color-taupe)] mt-0.5">
                                                        Size: {item.size} · Colour: {item.color}
                                                    </p>
                                                    {item.product.material && (
                                                        <p className="font-body text-xs text-[var(--color-taupe)]/70 mt-0.5">
                                                            {item.product.material}
                                                        </p>
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.product.id, item.size, item.color)}
                                                    className="text-[var(--color-taupe)] hover:text-[var(--color-rose)] transition-colors p-1"
                                                    aria-label={`Remove ${item.product.name}`}
                                                >
                                                    <TrashIcon />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                {/* Quantity */}
                                                <div className="flex items-center border border-[var(--color-blush)] rounded overflow-hidden">
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-[var(--color-plum)] hover:bg-[var(--color-blush)] transition-colors text-sm"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-8 h-8 flex items-center justify-center text-sm font-body text-[var(--color-charcoal)]">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                                                        className="w-8 h-8 flex items-center justify-center text-[var(--color-plum)] hover:bg-[var(--color-blush)] transition-colors text-sm"
                                                        aria-label="Increase quantity"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <div className="text-right">
                                                    <p className="font-body font-medium text-[var(--color-charcoal)]">
                                                        {formatPrice(item.product.price * item.quantity)}
                                                    </p>
                                                    {item.quantity > 1 && (
                                                        <p className="font-body text-xs text-[var(--color-taupe)]">
                                                            {formatPrice(item.product.price)} each
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── Summary ── */}
                        <aside className="mt-10 lg:mt-0">
                            <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm sticky top-[148px]">
                                <h2 className="font-display text-xl text-[var(--color-plum)] mb-6">Order Summary</h2>

                                <div className="space-y-3 text-sm font-body">
                                    <div className="flex justify-between text-[var(--color-taupe)]">
                                        <span>Subtotal ({count} item{count !== 1 ? 's' : ''})</span>
                                        <span>{formatPrice(total)}</span>
                                    </div>
                                    <div className="flex justify-between text-[var(--color-taupe)]">
                                        <span>Delivery</span>
                                        <span className={(total >= 1999) ? 'text-green-600 font-medium' : ''}>
                                            {total >= 1999 ? 'Free' : formatPrice(99)}
                                        </span>
                                    </div>
                                    {total < 1999 && (
                                        <p className="text-xs text-[var(--color-taupe)] bg-[var(--color-blush)] px-3 py-2 rounded">
                                            Add {formatPrice(1999 - total)} more for free delivery
                                        </p>
                                    )}
                                    <div className="border-t border-[var(--color-blush)] pt-3 flex justify-between font-medium text-[var(--color-charcoal)]">
                                        <span className="font-display text-base">Total</span>
                                        <span className="font-display text-base">{formatPrice(total + (total >= 1999 ? 0 : 99))}</span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-3">
                                    {/* TODO: Connect Razorpay / Stripe payment gateway */}
                                    <button
                                        disabled
                                        className="w-full py-3.5 text-sm font-body bg-[var(--color-plum)] text-white rounded opacity-60 cursor-not-allowed"
                                        title="Checkout coming soon — Razorpay integration in progress"
                                    >
                                        Proceed to Checkout
                                        <span className="block text-[10px] opacity-60 mt-0.5">Payment coming soon</span>
                                    </button>
                                    <Link
                                        href="/shop"
                                        className="block w-full text-center py-3 text-sm font-body border border-[var(--color-plum)] text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>

                                <p className="mt-4 text-center font-body text-xs text-[var(--color-taupe)]">
                                    Secure checkout via Razorpay · SSL encrypted
                                </p>
                            </div>
                        </aside>
                    </div>
                )}
            </section>

            {/* ── You may also like ── */}
            {suggestions.length > 0 && (
                <section className="py-16 bg-[var(--color-blush)]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="font-display text-3xl text-[var(--color-plum)] mb-8 text-center">You May Also Like</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                            {suggestions.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
