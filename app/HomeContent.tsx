'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';
import { useScrollReveal } from '@/hooks/useScrollReveal';

/* ── Categories showcase data ──────────────────────────────────────────────── */
const CATEGORIES = [
    {
        title: 'New In',
        subtitle: 'Just landed',
        href: '/shop?category=new-in',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop&q=80',
    },
    {
        title: 'Clothing',
        subtitle: 'From everyday to occasion',
        href: '/shop?category=clothing',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=750&fit=crop&q=80',
    },
    {
        title: 'Accessories',
        subtitle: 'Finishing touches',
        href: '/shop?category=accessories',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop&q=80',
    },
];

/* ── Brand values ──────────────────────────────────────────────────────────── */
const VALUES = [
    { icon: '✦', heading: 'Curated Quality', body: 'Every piece chosen for feel and longevity' },
    { icon: '♻', heading: 'Conscious Choices', body: 'Sustainable materials where possible' },
    { icon: '🚚', heading: 'Free Delivery', body: 'On all orders over ₹1,999' },
    { icon: '↩', heading: 'Easy Returns', body: '14-day hassle-free returns' },
];

/* ── Props ─────────────────────────────────────────────────────────────────── */
interface HomeContentProps {
    featured: Product[];
    allProducts: Product[];
}

export default function HomeContent({ featured, allProducts }: HomeContentProps) {
    const containerRef = useScrollReveal();

    return (
        <div ref={containerRef}>
            {/* ═══════════════════════════════════════════════════════════════════════
          HERO — Full-width editorial with layered gradient, bold heading, CTA
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="relative h-[100vh] min-h-[640px] bg-[var(--color-charcoal)] overflow-hidden" aria-label="Hero">
                <Image
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1200&fit=crop&q=90"
                    alt="Vistraa — women's fashion editorial"
                    fill
                    priority
                    className="object-cover object-center scale-105 animate-[scaleIn_1.2s_ease_forwards]"
                    sizes="100vw"
                />
                {/* Multi-layer gradient: bottom + side fade for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)] via-[var(--color-charcoal)]/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-plum)]/50 via-transparent to-transparent" />

                {/* Hero content */}
                <div className="relative z-10 h-full flex items-end pb-20 sm:pb-24 lg:items-center lg:pb-0">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                        <div className="max-w-xl animate-slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                            <p className="font-body text-[10px] sm:text-xs tracking-[0.35em] text-white/60 uppercase mb-3 sm:mb-4">
                                New Collection · 2026
                            </p>
                            <h1 className="font-display text-5xl sm:text-6xl lg:text-[5.5rem] text-white leading-[1.02] mb-5 sm:mb-6 tracking-[-0.02em]">
                                Dress Like<br />Yourself
                            </h1>
                            <p className="font-body text-sm sm:text-base text-white/75 leading-relaxed mb-8 max-w-sm">
                                Curated pieces for every woman — wherever she&apos;s going, whatever&nbsp;she&apos;s&nbsp;becoming.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Link
                                    href="/shop?category=new-in"
                                    className="group inline-flex items-center justify-center gap-2 px-9 py-4 font-body text-sm bg-white text-[var(--color-plum)] rounded-sm hover:bg-[var(--color-blush)] transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                                >
                                    Shop New In
                                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </Link>
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center justify-center px-9 py-4 font-body text-sm border border-white/40 text-white rounded-sm hover:bg-white/10 hover:border-white/60 transition-all duration-300 backdrop-blur-sm"
                                >
                                    Explore All
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-float hidden sm:flex flex-col items-center gap-1.5">
                    <span className="font-body text-[9px] tracking-[0.25em] uppercase text-white/40">Scroll</span>
                    <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          BRAND VALUES STRIP
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-10 sm:py-14 bg-white border-b border-[var(--color-blush)]" aria-label="Brand values">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center reveal-stagger">
                        {VALUES.map((item, i) => (
                            <div key={item.heading} className="reveal flex flex-col items-center gap-2" data-reveal-delay={i * 100}>
                                <span className="text-2xl mb-1 animate-float" style={{ animationDelay: `${i * 0.8}s` }}>{item.icon}</span>
                                <h3 className="font-display text-base text-[var(--color-plum)]">{item.heading}</h3>
                                <p className="font-body text-xs text-[var(--color-taupe)] leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          CATEGORY TILES — Large images with clean transitions
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-[var(--color-cream)]" aria-label="Shop by category">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 reveal">
                        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[var(--color-taupe)] mb-2">Explore</p>
                        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-plum)]">Shop by Category</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 reveal-stagger">
                        {CATEGORIES.map((cat, i) => (
                            <Link
                                key={cat.href}
                                href={cat.href}
                                className="reveal group relative aspect-[3/4] rounded-xl overflow-hidden block shadow-md hover:shadow-xl transition-shadow duration-500"
                                data-reveal-delay={i * 120}
                                aria-label={`Shop ${cat.title}`}
                            >
                                <Image
                                    src={cat.image}
                                    alt={cat.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    loading="lazy"
                                />
                                {/* Bottom gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)]/70 via-[var(--color-charcoal)]/10 to-transparent transition-opacity duration-500 group-hover:from-[var(--color-plum)]/80" />

                                {/* Content — slides up on hover */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 transition-transform duration-500 group-hover:-translate-y-1">
                                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-white/50 mb-1 transition-colors duration-300 group-hover:text-white/70">
                                        {cat.subtitle}
                                    </p>
                                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-2">{cat.title}</h3>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-body text-white/70 border-b border-white/30 pb-px transition-all duration-300 group-hover:text-white group-hover:border-white group-hover:gap-2">
                                        Shop Now
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                        </svg>
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          FEATURED COLLECTION — Editor's picks 4-6 products
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white" aria-label="Featured collection">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-10 sm:mb-12 reveal">
                        <div>
                            <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[var(--color-taupe)] mb-2">Editor&apos;s picks</p>
                            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-plum)]">New Favourites</h2>
                        </div>
                        <Link
                            href="/shop"
                            className="hidden sm:inline-flex items-center gap-1.5 font-body text-sm text-[var(--color-rose)] hover:text-[var(--color-plum)] transition-colors underline underline-offset-4 decoration-[var(--color-rose)]/40 hover:decoration-[var(--color-plum)]"
                        >
                            View all
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 reveal-stagger">
                        {featured.slice(0, 4).map((product) => (
                            <div key={product.id} className="reveal">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10 sm:hidden reveal">
                        <Link href="/shop" className="inline-flex items-center gap-1.5 font-body text-sm text-[var(--color-rose)] underline underline-offset-4">
                            View all →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          BRAND STORY TEASER  — Editorial image + text
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-[var(--color-cream)]" aria-label="Brand story">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                        {/* Image */}
                        <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-10 lg:mb-0 reveal shadow-lg">
                            <Image
                                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&h=1125&fit=crop&q=85"
                                alt="Behind the scenes at Vistraa"
                                fill
                                className="object-cover object-top"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                loading="lazy"
                            />
                            {/* Subtle colour overlay to tie to brand */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-plum)]/15 via-transparent to-[var(--color-rose)]/10" />
                        </div>

                        {/* Copy */}
                        <div className="reveal" data-reveal-delay="200">
                            <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[var(--color-taupe)] mb-3">Our Story</p>
                            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--color-plum)] leading-snug mb-6">
                                Fashion. With&nbsp;Purpose.
                            </h2>
                            <p className="font-body text-sm sm:text-base text-[var(--color-taupe)] leading-relaxed mb-4">
                                Vistraa was born from a simple idea — that beautiful clothes shouldn&apos;t cost the earth, and everyday dressing should feel like an act of self‐expression, not obligation.
                            </p>
                            <p className="font-body text-sm sm:text-base text-[var(--color-taupe)] leading-relaxed mb-8">
                                Every piece in our collection is carefully curated for timeless silhouettes, quality fabrics, and effortless wearability. We believe in building a wardrobe that lasts — in both style and substance.
                            </p>
                            <Link
                                href="/about"
                                className="group inline-flex items-center gap-2 font-body text-sm text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                            >
                                <span className="border-b border-[var(--color-plum)]/30 pb-px group-hover:border-[var(--color-rose)]">Learn more about us</span>
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          FULL PRODUCT EDIT
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 bg-white" aria-label="All products">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12 reveal">
                        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[var(--color-taupe)] mb-2">Everything</p>
                        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-plum)]">The Full Edit</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 reveal-stagger">
                        {allProducts.map((product) => (
                            <div key={product.id} className="reveal">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════════
          NEWSLETTER + FINAL CTA
         ═══════════════════════════════════════════════════════════════════════ */}
            <section className="py-20 sm:py-28 bg-[var(--color-plum)] text-white" aria-label="Newsletter">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
                    <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/50 mb-3">Stay in the loop</p>
                    <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
                        Join the Vistraa Edit
                    </h2>
                    <p className="font-body text-sm text-white/70 mb-10 max-w-md mx-auto leading-relaxed">
                        New drops, styling inspiration, and member-exclusive access — straight to your inbox. No spam, ever.
                    </p>
                    <NewsletterSignup />
                </div>
            </section>
        </div>
    );
}
