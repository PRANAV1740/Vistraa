'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import type { Product } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';
import { formatPrice } from '@/lib/products';

function HeartIcon({ filled = false }: { filled?: boolean }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : 1.5} className="w-5 h-5 transition-colors">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
    );
}

interface ProductDetailProps {
    product: Product;
    relatedProducts: Product[];
}

export default function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
    // State
    const [activeImageIdx, setActiveImageIdx] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '');
    const [qty, setQty] = useState(1);
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

    // Store connections
    const { addItem } = useCartStore();
    const { ids, toggle } = useWishlistStore();
    const wishlisted = ids.includes(product.id);

    // Auto-select size if there's only one (e.g. 'One Size' accessories)
    useEffect(() => {
        if (product.sizes.length === 1) {
            setSelectedSize(product.sizes[0]);
        }
    }, [product.sizes]);

    function handleAddToCart() {
        if (!selectedSize || !selectedColor) return;
        addItem(product, selectedSize, selectedColor);
    }

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setZoomPos({ x, y });
    }

    // --- Handlers for Size Guide Modal ---
    // To avoid body scroll when modal is open
    useEffect(() => {
        if (showSizeGuide) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = '';
        return () => { document.body.style.overflow = ''; };
    }, [showSizeGuide]);

    return (
        <div className="bg-[var(--color-cream)] min-h-screen pt-4 sm:pt-8 pb-20">
            {/* ── Breadcrumb ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-xs font-body text-[var(--color-taupe)] uppercase tracking-widest">
                <Link href="/" className="hover:text-[var(--color-plum)] transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <Link href={`/shop?category=${product.category}`} className="hover:text-[var(--color-plum)] transition-colors">
                    {product.category.replace('-', ' ')}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-[var(--color-plum)]">{product.name}</span>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">

                    {/* ══════════════════════════════════════════════════════════════════
              LEFT: GALLERY 
             ══════════════════════════════════════════════════════════════════ */}
                    <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 mb-10 lg:mb-0 lg:sticky lg:top-[120px]">
                        {/* Thumbnails (vertical on desktop, horizontal on mobile) */}
                        <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible no-scrollbar snap-x">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIdx(idx)}
                                    className={`relative w-16 h-20 sm:w-20 sm:h-24 flex-shrink-0 snap-start overflow-hidden rounded-[4px] transition-all duration-200 ${activeImageIdx === idx ? 'ring-1 ring-[var(--color-plum)] ring-offset-2 opacity-100' : 'opacity-60 hover:opacity-100'
                                        }`}
                                    aria-label={`View image ${idx + 1}`}
                                >
                                    <Image src={img} alt={`${product.name} thumbnail`} fill className="object-cover" sizes="80px" />
                                </button>
                            ))}
                        </div>

                        {/* Main Image with Zoom */}
                        <div
                            className="relative aspect-[4/5] w-full rounded-lg bg-[var(--color-blush)] overflow-hidden img-zoom-container group"
                            onMouseMove={handleMouseMove}
                            style={{ '--zoom-x': `${zoomPos.x}%`, '--zoom-y': `${zoomPos.y}%` } as React.CSSProperties}
                        >
                            <Image
                                src={product.images[activeImageIdx]}
                                alt={product.name}
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />

                            {/* Badges */}
                            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
                                {product.category === 'new-in' && (
                                    <span className="bg-white/90 backdrop-blur text-[var(--color-plum)] text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-sm">New</span>
                                )}
                                {product.comparePrice && (
                                    <span className="bg-[var(--color-rose)]/90 backdrop-blur text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-sm">Sale</span>
                                )}
                            </div>
                        </div>
                    </div>


                    {/* ══════════════════════════════════════════════════════════════════
              RIGHT: DETAILS & CONTROLS
             ══════════════════════════════════════════════════════════════════ */}
                    <div className="animate-fade-in lg:pt-4">
                        <div className="flex justify-between items-start gap-4 mb-3">
                            <h1 className="font-display text-4xl sm:text-5xl text-[var(--color-plum)] leading-[1.1]">{product.name}</h1>
                            <button
                                onClick={() => toggle(product.id)}
                                className={`p-2 rounded-full transition-all ${wishlisted ? 'bg-[var(--color-rose)]/10 text-[var(--color-rose)]' : 'bg-transparent text-[var(--color-taupe)] hover:bg-[var(--color-blush)] hover:text-[var(--color-plum)]'
                                    }`}
                                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                            >
                                <HeartIcon filled={wishlisted} />
                            </button>
                        </div>

                        <div className="flex items-center gap-3 mb-6">
                            <span className="font-body text-xl font-medium text-[var(--color-charcoal)]">{formatPrice(product.price)}</span>
                            {product.comparePrice && (
                                <span className="font-body text-base text-[var(--color-taupe)] line-through">{formatPrice(product.comparePrice)}</span>
                            )}
                        </div>

                        <p className="font-body text-sm sm:text-base text-[var(--color-taupe)] leading-relaxed mb-8">
                            {product.description}
                        </p>

                        <div className="h-px w-full bg-[var(--color-taupe)]/20 mb-8" />

                        {/* Colors */}
                        {product.colors.length > 0 && (
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="font-body text-xs tracking-widest uppercase text-[var(--color-charcoal)]">Colour: {selectedColor}</span>
                                </div>
                                <div className="flex gap-3">
                                    {product.colors.map(color => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color.name)}
                                            className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color.name ? 'border-[var(--color-plum)] scale-110' : 'border-transparent hover:scale-105 shadow-sm'
                                                }`}
                                            style={{ backgroundColor: color.hex }}
                                            aria-label={`Select ${color.name}`}
                                            title={color.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sizes */}
                        {product.sizes.length > 0 && (
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="font-body text-xs tracking-widest uppercase text-[var(--color-charcoal)]">
                                        Size: {selectedSize || <span className="text-[var(--color-taupe)]">Select one</span>}
                                    </span>
                                    <button
                                        onClick={() => setShowSizeGuide(true)}
                                        className="font-body text-[10px] tracking-widest uppercase text-[var(--color-taupe)] underline underline-offset-4 hover:text-[var(--color-plum)] transition-colors"
                                    >
                                        Size Guide
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`h-11 px-5 border rounded-sm font-body text-sm transition-all ${selectedSize === size
                                                    ? 'border-[var(--color-plum)] bg-[var(--color-plum)] text-white'
                                                    : 'border-[var(--color-taupe)]/40 text-[var(--color-charcoal)] hover:border-[var(--color-plum)]'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-4 mb-10">
                            {/* Qty selector */}
                            <div className="flex items-center border border-[var(--color-taupe)]/40 rounded-sm h-14 flex-shrink-0">
                                <button
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="w-12 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-blush)] transition-colors"
                                    aria-label="Decrease quantity"
                                >−</button>
                                <span className="w-8 text-center font-body text-sm">{qty}</span>
                                <button
                                    onClick={() => setQty(qty + 1)}
                                    className="w-12 h-full flex items-center justify-center text-[var(--color-charcoal)] hover:bg-[var(--color-blush)] transition-colors"
                                    aria-label="Increase quantity"
                                >+</button>
                            </div>

                            {/* Add to Cart */}
                            <button
                                onClick={handleAddToCart}
                                disabled={!product.inStock || (product.sizes.length > 0 && !selectedSize)}
                                className={`flex-1 h-14 font-body text-sm rounded-sm transition-all flex items-center justify-center gap-2 ${!product.inStock
                                        ? 'bg-[var(--color-charcoal)]/10 text-[var(--color-charcoal)]/50 cursor-not-allowed'
                                        : 'bg-[var(--color-plum)] text-white hover:bg-[var(--color-rose)] shadow-lg shadow-plum/20'
                                    }`}
                            >
                                {!product.inStock ? 'Sold Out' : (
                                    <>
                                        Add to Bag
                                        <span className="text-white/60 mx-1">—</span>
                                        {formatPrice(product.price * qty)}
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Product Meta Accordion style (simplified for now as static lists) */}
                        <div className="border-t border-[var(--color-taupe)]/20 py-6">
                            <h3 className="font-display text-lg text-[var(--color-plum)] mb-2">Details &amp; Care</h3>
                            {product.material && (
                                <p className="font-body text-sm text-[var(--color-taupe)] mb-1">
                                    <strong className="font-medium text-[var(--color-charcoal)]">Material:</strong> {product.material}
                                </p>
                            )}
                            {product.careInstructions && (
                                <p className="font-body text-sm text-[var(--color-taupe)] mb-5">
                                    <strong className="font-medium text-[var(--color-charcoal)]">Care:</strong> {product.careInstructions}
                                </p>
                            )}

                            <div className="flex items-center gap-2 text-xs font-body text-[var(--color-charcoal)] mt-4">
                                <svg className="w-4 h-4 text-[var(--color-taupe)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h.008v.008h-.008v-.008z" /></svg>
                                <span>Free delivery on orders over ₹1,999</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-body text-[var(--color-charcoal)] mt-2">
                                <svg className="w-4 h-4 text-[var(--color-taupe)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>
                                <span>14-day hassle-free returns</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════════
          BOTTOM: RELATED PRODUCTS CAROUSEL
         ══════════════════════════════════════════════════════════════════ */}
            {relatedProducts.length > 0 && (
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
                    <div className="flex items-end justify-between mb-8">
                        <h2 className="font-display text-3xl sm:text-4xl text-[var(--color-plum)]">Complete the Look</h2>
                    </div>
                    <div className="flex gap-4 sm:gap-6 overflow-x-auto snap-x no-scrollbar pb-8">
                        {relatedProducts.map(related => (
                            <div key={related.id} className="w-[260px] sm:w-[300px] flex-shrink-0 snap-start">
                                <ProductCard product={related} />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ══════════════════════════════════════════════════════════════════
          MODAL: SIZE GUIDE
         ══════════════════════════════════════════════════════════════════ */}
            {showSizeGuide && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[var(--color-charcoal)]/40 backdrop-blur-sm" onClick={() => setShowSizeGuide(false)} />
                    <div className="relative bg-[var(--color-cream)] w-full max-w-2xl rounded-xl shadow-2xl p-6 sm:p-10 animate-scale-in">
                        <button
                            onClick={() => setShowSizeGuide(false)}
                            className="absolute top-4 right-4 p-2 text-[var(--color-taupe)] hover:text-[var(--color-plum)] bg-[var(--color-blush)] rounded-full transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <h2 className="font-display text-3xl text-[var(--color-plum)] mb-2">Size Guide</h2>
                        <p className="font-body text-sm text-[var(--color-taupe)] mb-6">Measurements are in inches. If you are between sizes, we recommend sizing up.</p>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-[var(--color-blush)] font-body text-[10px] tracking-widest uppercase text-[var(--color-taupe)]">
                                        <th className="py-3 px-2">Size</th>
                                        <th className="py-3 px-2">UK/AU</th>
                                        <th className="py-3 px-2">Bust</th>
                                        <th className="py-3 px-2">Waist</th>
                                        <th className="py-3 px-2">Hips</th>
                                    </tr>
                                </thead>
                                <tbody className="font-body text-sm text-[var(--color-charcoal)]">
                                    {[
                                        { s: 'XS', uk: '6', b: '32', w: '24', h: '35' },
                                        { s: 'S', uk: '8', b: '34', w: '26', h: '37' },
                                        { s: 'M', uk: '10', b: '36', w: '28', h: '39' },
                                        { s: 'L', uk: '12', b: '38', w: '30', h: '41' },
                                        { s: 'XL', uk: '14', b: '40', w: '32', h: '43' },
                                    ].map((row, i) => (
                                        <tr key={row.s} className={i % 2 === 0 ? 'bg-[var(--color-blush)]/30' : ''}>
                                            <td className="py-3 px-2 font-medium">{row.s}</td>
                                            <td className="py-3 px-2 text-[var(--color-taupe)]">{row.uk}</td>
                                            <td className="py-3 px-2">{row.b}"</td>
                                            <td className="py-3 px-2">{row.w}"</td>
                                            <td className="py-3 px-2">{row.h}"</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
