import React from 'react';
import Link from 'next/link';
import NewsletterSignup from '@/components/newsletter/NewsletterSignup';

const LINKS = {
    Shop: [
        { label: 'New In', href: '/shop?category=new-in' },
        { label: 'Clothing', href: '/shop?category=clothing' },
        { label: 'Accessories', href: '/shop?category=accessories' },
        { label: 'Sale', href: '/shop?sale=true' },
    ],
    Help: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Size Guide', href: '#' },          // TODO: size guide page
        { label: 'Returns', href: '#' },          // TODO: returns page
        { label: 'Shipping', href: '#' },          // TODO: shipping info
    ],
    Company: [
        { label: 'About Us', href: '/about' },
        { label: 'Sustainability', href: '#' },       // TODO: sustainability page
        { label: 'Careers', href: '#' },          // TODO
        { label: 'Press', href: '#' },          // TODO
    ],
};

const SOCIALS = [
    {
        label: 'Instagram',
        href: 'https://instagram.com',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
        ),
    },
    {
        label: 'Pinterest',
        href: 'https://pinterest.com',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="bg-[var(--color-plum)] text-white" aria-label="Site footer">
            {/* Newsletter */}
            <div className="border-b border-white/10 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <NewsletterSignup />
                </div>
            </div>

            {/* Links */}
            <div className="py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 md:grid-cols-4">
                        {/* Brand column */}
                        <div className="col-span-2 md:col-span-1">
                            <p className="font-display text-3xl tracking-[0.12em] text-white/90 uppercase mb-4">
                                Vistraa
                            </p>
                            <p className="font-body text-sm text-white/60 leading-relaxed max-w-[200px]">
                                Curated collections for the woman who moves through the world with intention.
                            </p>
                            <div className="flex gap-4 mt-6">
                                {SOCIALS.map(s => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-white/50 hover:text-white transition-colors duration-200"
                                        aria-label={s.label}
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Link columns */}
                        {Object.entries(LINKS).map(([heading, links]) => (
                            <div key={heading}>
                                <h3 className="font-body text-xs font-medium tracking-[0.15em] text-white/50 uppercase mb-4">
                                    {heading}
                                </h3>
                                <ul className="space-y-2.5" role="list">
                                    {links.map(link => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="font-body text-sm text-white/70 hover:text-white transition-colors duration-200"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legal */}
            <div className="border-t border-white/10 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="font-body text-xs text-white/40">
                        © {new Date().getFullYear()} Vistraa. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="font-body text-xs text-white/40 hover:text-white/70 transition-colors">Privacy</Link>
                        <Link href="#" className="font-body text-xs text-white/40 hover:text-white/70 transition-colors">Terms</Link>
                        <Link href="#" className="font-body text-xs text-white/40 hover:text-white/70 transition-colors">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
