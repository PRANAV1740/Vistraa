'use client';
import React, { useState } from 'react';
import Button from '@/components/ui/Button';

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message }: { message: string }) {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[var(--color-plum)] text-white text-sm font-body px-6 py-3 rounded-full shadow-lg animate-slide-up">
            {message}
        </div>
    );
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const CONTACT_DETAILS = [
    { icon: '📍', label: 'Address', value: '14, Kala Ghoda, Fort, Mumbai 400 001' },
    { icon: '📞', label: 'Phone', value: '+91 98 2000 0000', href: 'tel:+919820000000' },
    { icon: '✉️', label: 'Email', value: 'hello@vistraa.com', href: 'mailto:hello@vistraa.com' },
    { icon: '🕐', label: 'Hours', value: 'Mon – Sat, 10 am – 7 pm IST' },
];

export default function ContactContent() {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<FormStatus>('idle');
    const [toast, setToast] = useState('');

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setStatus('loading');

        // TODO: Replace with real form submission (e.g. Resend, Nodemailer, Formspree)
        await new Promise(r => setTimeout(r, 1000));
        console.log('[Contact] Form submitted:', formData);

        setStatus('success');
        setToast('Thanks! We\'ll get back to you within 24 hours. 💌');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => { setToast(''); setStatus('idle'); }, 4000);
    }

    const inputClass =
        'w-full px-4 py-3 bg-white border border-[var(--color-nude)] rounded text-sm font-body text-[var(--color-charcoal)] placeholder-[var(--color-taupe)] focus:outline-none focus:border-[var(--color-rose)] transition-colors';

    return (
        <div className="bg-[var(--color-cream)] min-h-screen">
            {/* Header */}
            <div className="bg-[var(--color-blush)] py-16 text-center">
                <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-2">Get in touch</p>
                <h1 className="font-display text-5xl text-[var(--color-plum)]">Contact Us</h1>
                <p className="font-body text-sm text-[var(--color-taupe)] mt-3 max-w-md mx-auto">
                    Have a question about an order? Want to collaborate? We&apos;d love to hear from you.
                </p>
            </div>

            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                    {/* Contact details */}
                    <aside className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="font-display text-2xl text-[var(--color-plum)] mb-6">Our Details</h2>
                            <ul className="space-y-5">
                                {CONTACT_DETAILS.map(detail => (
                                    <li key={detail.label} className="flex items-start gap-3">
                                        <span className="text-lg mt-0.5" role="img" aria-label={detail.label}>{detail.icon}</span>
                                        <div>
                                            <p className="font-body text-xs text-[var(--color-taupe)] uppercase tracking-widest mb-0.5">{detail.label}</p>
                                            {detail.href ? (
                                                <a href={detail.href} className="font-body text-sm text-[var(--color-plum)] hover:text-[var(--color-rose)] transition-colors">
                                                    {detail.value}
                                                </a>
                                            ) : (
                                                <p className="font-body text-sm text-[var(--color-plum)]">{detail.value}</p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-display text-xl text-[var(--color-plum)] mb-3">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-[var(--color-taupe)] hover:text-[var(--color-rose)] transition-colors">Instagram</a>
                                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-[var(--color-taupe)] hover:text-[var(--color-rose)] transition-colors">Pinterest</a>
                            </div>
                        </div>
                    </aside>

                    {/* Contact form */}
                    <div className="lg:col-span-3">
                        <h2 className="font-display text-2xl text-[var(--color-plum)] mb-6">Send a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="name" className="block font-body text-xs tracking-wide uppercase text-[var(--color-taupe)] mb-1.5">
                                        Name *
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                        className={inputClass}
                                        disabled={status === 'loading'}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block font-body text-xs tracking-wide uppercase text-[var(--color-taupe)] mb-1.5">
                                        Email *
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className={inputClass}
                                        disabled={status === 'loading'}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block font-body text-xs tracking-wide uppercase text-[var(--color-taupe)] mb-1.5">
                                    Subject
                                </label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className={inputClass}
                                    disabled={status === 'loading'}
                                >
                                    <option value="">Select a topic</option>
                                    <option value="order">Order Enquiry</option>
                                    <option value="returns">Returns & Exchanges</option>
                                    <option value="product">Product Question</option>
                                    <option value="collaboration">Collaboration</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block font-body text-xs tracking-wide uppercase text-[var(--color-taupe)] mb-1.5">
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    className={`${inputClass} resize-none`}
                                    disabled={status === 'loading'}
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                fullWidth
                                loading={status === 'loading'}
                            >
                                {status === 'success' ? '✓ Message Sent!' : 'Send Message'}
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {toast && <Toast message={toast} />}
        </div>
    );
}
