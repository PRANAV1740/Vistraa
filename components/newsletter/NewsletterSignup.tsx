'use client';
import React, { useState } from 'react';

export default function NewsletterSignup({ compact = false }: { compact?: boolean }) {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!email) return;
        setStatus('loading');

        // TODO: Replace with real newsletter API (Mailchimp, ConvertKit, etc.)
        await new Promise(r => setTimeout(r, 800)); // simulate latency
        console.log('[Newsletter] Subscribed:', email);

        setStatus('success');
        setMessage('You\'re on the list! Expect the best of Vistraa in your inbox.');
        setEmail('');
    }

    if (compact) {
        return (
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm w-full">
                <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="flex-1 px-3 py-2 text-sm bg-white/10 border border-white/20 rounded text-white placeholder-white/40 focus:outline-none focus:border-white/60"
                    aria-label="Email address for newsletter"
                    disabled={status === 'loading' || status === 'success'}
                />
                <button
                    type="submit"
                    disabled={status === 'loading' || status === 'success'}
                    className="px-4 py-2 text-xs font-body font-medium bg-white text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors disabled:opacity-60"
                >
                    {status === 'loading' ? '...' : status === 'success' ? '✓' : 'Join'}
                </button>
            </form>
        );
    }

    return (
        <div className="text-center max-w-lg mx-auto">
            <p className="font-body text-xs text-white/40 uppercase tracking-[0.2em] mb-2">Stay in the loop</p>
            <h2 className="font-display text-3xl text-white mb-3">
                New arrivals, curated stories
            </h2>
            <p className="font-body text-sm text-white/60 mb-6">
                Subscribe for early access to new collections, style guides, and members-only offers.
            </p>

            {status === 'success' ? (
                <p className="font-body text-sm text-white/80 bg-white/10 rounded px-6 py-3 inline-block">
                    {message}
                </p>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="flex-1 px-4 py-3 text-sm bg-white/10 border border-white/20 rounded text-white placeholder-white/40 focus:outline-none focus:border-white/60 focus:ring-0"
                        aria-label="Email address"
                        disabled={status === 'loading'}
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="px-6 py-3 text-sm font-body font-medium bg-white text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors disabled:opacity-60 whitespace-nowrap"
                    >
                        {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
                    </button>
                </form>
            )}
        </div>
    );
}
