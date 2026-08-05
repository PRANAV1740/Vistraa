'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/products';

function CloseIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}
function TrashIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
    );
}

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, itemCount } = useCartStore();
    const count = itemCount();
    const total = subtotal();

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="drawer-overlay"
                onClick={closeCart}
                aria-hidden="true"
            />

            {/* Panel */}
            <div
                className="drawer-panel animate-slide-in-right"
                role="dialog"
                aria-modal="true"
                aria-label="Shopping cart"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-blush)]">
                    <h2 className="font-display text-xl text-[var(--color-plum)] tracking-wide">
                        Your Bag
                        {count > 0 && (
                            <span className="ml-2 text-sm font-body font-normal text-[var(--color-taupe)]">
                                ({count})
                            </span>
                        )}
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-1.5 text-[var(--color-plum)] hover:text-[var(--color-rose)] hover:bg-[var(--color-blush)] rounded transition-colors"
                        aria-label="Close cart"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Cart items */}
                <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-4 space-y-5">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-16 gap-4">
                            <p className="font-display text-2xl text-[var(--color-taupe)]">Your bag is empty</p>
                            <p className="font-body text-sm text-[var(--color-taupe)]">
                                Discover pieces you&apos;ll love.
                            </p>
                            <Link
                                href="/shop"
                                onClick={closeCart}
                                className="mt-2 inline-block px-6 py-2.5 text-sm font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                            >
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        items.map(item => (
                            <div
                                key={`${item.product.id}-${item.size}-${item.color}`}
                                className="flex gap-4"
                            >
                                {/* Product image */}
                                <Link
                                    href={`/product/${item.product.slug}`}
                                    onClick={closeCart}
                                    className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-[var(--color-blush)]"
                                >
                                    <Image
                                        src={item.product.images[0]}
                                        alt={item.product.name}
                                        fill
                                        className="object-cover"
                                        sizes="80px"
                                    />
                                </Link>

                                {/* Details */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start gap-2">
                                        <Link
                                            href={`/product/${item.product.slug}`}
                                            onClick={closeCart}
                                            className="font-display text-sm text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors leading-snug"
                                        >
                                            {item.product.name}
                                        </Link>
                                        <button
                                            onClick={() => removeItem(item.product.id, item.size, item.color)}
                                            className="flex-shrink-0 text-[var(--color-taupe)] hover:text-[var(--color-rose)] transition-colors p-1"
                                            aria-label={`Remove ${item.product.name} from cart`}
                                        >
                                            <TrashIcon />
                                        </button>
                                    </div>
                                    <p className="font-body text-xs text-[var(--color-taupe)] mt-0.5">
                                        {item.size} · {item.color}
                                    </p>
                                    <div className="flex items-center justify-between mt-2">
                                        {/* Quantity */}
                                        <div className="flex items-center border border-[var(--color-blush)] rounded overflow-hidden">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                                                className="w-7 h-7 flex items-center justify-center text-[var(--color-plum)] hover:bg-[var(--color-blush)] transition-colors text-sm"
                                                aria-label="Decrease quantity"
                                            >
                                                −
                                            </button>
                                            <span className="w-7 h-7 flex items-center justify-center text-xs font-body text-[var(--color-charcoal)]">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                                                className="w-7 h-7 flex items-center justify-center text-[var(--color-plum)] hover:bg-[var(--color-blush)] transition-colors text-sm"
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <span className="font-body text-sm font-medium text-[var(--color-charcoal)]">
                                            {formatPrice(item.product.price * item.quantity)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-[var(--color-blush)] px-6 py-5 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="font-body text-sm text-[var(--color-taupe)]">Subtotal</span>
                            <span className="font-display text-lg text-[var(--color-plum)]">{formatPrice(total)}</span>
                        </div>
                        <p className="font-body text-xs text-[var(--color-taupe)]">
                            Taxes and delivery calculated at checkout.
                        </p>
                        <Link
                            href="/cart"
                            onClick={closeCart}
                            className="block w-full text-center py-3 text-sm font-body bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors"
                        >
                            View Cart
                        </Link>
                        <button
                            className="block w-full text-center py-3 text-sm font-body border border-[var(--color-plum)] text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors opacity-60 cursor-not-allowed"
                            disabled
                            title="Checkout coming soon"
                        >
                            {/* TODO: connect Razorpay checkout */}
                            Checkout — Coming Soon
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
