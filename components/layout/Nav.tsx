'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import CartDrawer from '@/components/cart/CartDrawer';

const NAV_LINKS = [
    { label: 'New In', href: '/shop?category=new-in' },
    { label: 'Clothing', href: '/shop?category=clothing' },
    { label: 'Accessories', href: '/shop?category=accessories' },
    { label: 'About', href: '/about' },
];

// ─── Icons ────────────────────────────────────────────────────────────────────
function SearchIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
        </svg>
    );
}
function HeartIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
    );
}
function BagIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
        </svg>
    );
}
function HamburgerIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
    );
}
function CloseIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
    );
}

// ─── Nav component ────────────────────────────────────────────────────────────
export default function Nav() {
    const { itemCount, openCart } = useCartStore();
    const { ids: wishlistIds } = useWishlistStore();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const count = itemCount();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Lock body scroll when mobile menu open
    useEffect(() => {
        if (mobileOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
                        ? 'bg-[var(--color-cream)]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(92,61,71,0.08)]'
                        : 'bg-[var(--color-cream)]'
                    }`}
            >
                {/* Announcement bar */}
                <div className="bg-[var(--color-plum)] text-white text-center text-[11px] font-body tracking-widest py-1.5">
                    FREE DELIVERY ON ORDERS OVER ₹1,999 &nbsp;·&nbsp; NEW ARRIVALS EVERY FRIDAY
                </div>

                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
                    <div className="flex items-center justify-between h-16">

                        {/* ── Mobile: hamburger ── */}
                        <button
                            className="lg:hidden p-2 -ml-2 text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={mobileOpen}
                        >
                            <HamburgerIcon />
                        </button>

                        {/* ── Logo ── */}
                        <Link
                            href="/"
                            className="font-display text-2xl tracking-[0.12em] text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors duration-200 uppercase"
                            aria-label="Vistraa — go to homepage"
                        >
                            Vistraa
                        </Link>

                        {/* ── Desktop nav links ── */}
                        <ul className="hidden lg:flex items-center gap-8" role="list">
                            {NAV_LINKS.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="font-body text-sm text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors duration-200 tracking-wide relative after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-[var(--color-rose)] hover:after:w-full after:transition-all after:duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* ── Action icons ── */}
                        <div className="flex items-center gap-1">
                            <Link
                                href="/shop"
                                className="p-2 text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors hidden sm:block"
                                aria-label="Search"
                            >
                                <SearchIcon />
                            </Link>
                            <Link
                                href="/wishlist"
                                className="relative p-2 text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                                aria-label={`Wishlist (${wishlistIds.length} items)`}
                            >
                                <HeartIcon />
                                {wishlistIds.length > 0 && (
                                    <span className="absolute top-1 right-1 min-w-[16px] h-4 text-[10px] font-bold bg-[var(--color-rose)] text-white rounded-full flex items-center justify-center px-0.5">
                                        {wishlistIds.length}
                                    </span>
                                )}
                            </Link>
                            <button
                                onClick={openCart}
                                className="relative p-2 text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                                aria-label={`Cart (${count} item${count !== 1 ? 's' : ''})`}
                            >
                                <BagIcon />
                                {count > 0 && (
                                    <span className="absolute top-1 right-1 min-w-[16px] h-4 text-[10px] font-bold bg-[var(--color-plum)] text-white rounded-full flex items-center justify-center px-0.5">
                                        {count}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            {/* ── Mobile drawer ── */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-[var(--color-charcoal)]/40 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                        aria-hidden="true"
                    />
                    {/* Panel */}
                    <nav
                        className="absolute left-0 top-0 bottom-0 w-72 bg-[var(--color-cream)] flex flex-col animate-slide-in-right"
                        aria-label="Mobile navigation"
                        style={{ animation: 'slideInRight 0.3s ease forwards' }}
                    >
                        <div className="flex items-center justify-between px-6 h-16 border-b border-[var(--color-blush)]">
                            <span className="font-display text-xl tracking-[0.12em] text-[var(--color-plum)] uppercase">Vistraa</span>
                            <button
                                onClick={() => setMobileOpen(false)}
                                className="p-2 text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors"
                                aria-label="Close menu"
                            >
                                <CloseIcon />
                            </button>
                        </div>
                        <ul className="flex flex-col py-6" role="list">
                            {NAV_LINKS.map(link => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-6 py-3.5 font-display text-lg text-[var(--color-plum)] hover:text-[var(--color-rose)] hover:bg-[var(--color-blush)] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto px-6 pb-10 space-y-3">
                            <Link
                                href="/wishlist"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 py-2 text-[var(--color-plum)] font-body text-sm hover:text-[var(--color-rose)] transition-colors"
                            >
                                <HeartIcon /> Wishlist ({wishlistIds.length})
                            </Link>
                            <Link
                                href="/contact"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 py-2 text-[var(--color-plum)] font-body text-sm hover:text-[var(--color-rose)] transition-colors"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </nav>
                </div>
            )}

            {/* Cart Drawer */}
            <CartDrawer />
        </>
    );
}
