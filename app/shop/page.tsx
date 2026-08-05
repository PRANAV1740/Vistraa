import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ShopContent from './ShopContent';

export const metadata: Metadata = {
    title: 'Shop',
    description:
        'Browse Vistraa\'s full collection of women\'s clothing and accessories. Filter by category, price, and size.',
};

export default function ShopPage() {
    return (
        <Suspense fallback={
            <div className="bg-[var(--color-cream)] min-h-screen flex items-center justify-center">
                <p className="font-display text-2xl text-[var(--color-taupe)] animate-pulse">Loading…</p>
            </div>
        }>
            <ShopContent />
        </Suspense>
    );
}
