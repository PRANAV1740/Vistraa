import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About Us',
    description:
        'The story behind Vistraa — a women\'s clothing brand built on the belief that every woman deserves fashion crafted with care, intention, and beauty.',
};

const VALUES = [
    {
        icon: '✦',
        title: 'Intentional Curation',
        body: 'Every piece in the Vistraa catalogue is hand-selected for quality, feel, and longevity. We work with makers who share our belief that clothing should outlast trends.',
    },
    {
        icon: '♻',
        title: 'Conscious by Design',
        body: 'We prefer natural fibres, investigate our supply chain, and choose packaging that can be composted or reused. Fashion can be beautiful and responsible simultaneously.',
    },
    {
        icon: '❤',
        title: 'Made for Real Women',
        body: 'We design for women of every shape and schedule — pieces that dress up, down, and everywhere in between. Inclusive sizing is a continuing priority, not an afterthought.',
    },
];

const TEAM = [
    {
        name: 'Ananya Sharma',
        role: 'Founder & Creative Director',
        bio: 'Former textile designer with 10 years in luxury fashion. Started Vistraa to bring curated style within reach for every Indian woman.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=600&fit=crop&q=80',
    },
    {
        name: 'Priya Mehra',
        role: 'Head of Buying',
        bio: 'Trained in Paris, obsessed with fabric. She travels six months a year to discover the makers behind every piece.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=600&fit=crop&q=80',
    },
    {
        name: 'Ritu Kapoor',
        role: 'Brand & Community',
        bio: 'Community builder. Ritu brings together the growing Vistraa circle of women who believe in dressing with purpose.',
        image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=500&h=600&fit=crop&q=80',
    },
];

export default function AboutPage() {
    return (
        <div className="bg-[var(--color-cream)]">
            {/* ── Hero ── */}
            <section className="relative h-[60vh] min-h-[400px] overflow-hidden" aria-label="About hero">
                <Image
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&h=800&fit=crop&q=80"
                    alt="Women shopping together — the Vistraa community"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-[var(--color-plum)]/55" />
                <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
                    <div className="animate-slide-up">
                        <p className="font-body text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Our story</p>
                        <h1 className="font-display text-5xl sm:text-6xl text-white">Fashion. With Purpose.</h1>
                    </div>
                </div>
            </section>

            {/* ── Mission ── */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center" aria-label="Mission">
                <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-4">Why we exist</p>
                <h2 className="font-display text-4xl text-[var(--color-plum)] mb-8 leading-snug">
                    Empowering women through curated fashion.
                </h2>
                <div className="space-y-5 font-body text-base text-[var(--color-charcoal)] leading-relaxed text-left">
                    <p>
                        Vistraa was born from a simple frustration: Indian women deserved a store that treated them as adults with taste — not a discount aggregator or a fast-fashion firehose. We wanted a destination that felt quiet, considered, and genuinely exciting to browse.
                    </p>
                    <p>
                        Founded in 2023, Vistraa is a small team obsessed with the details. We travel to meet our makers, we handle every sample before it goes live, and we write every piece of copy ourselves. When we say a fabric is soft, we mean we&apos;ve held it in our hands.
                    </p>
                    <p>
                        The result is a catalogue of pieces that stay relevant season after season, where quality justifies every rupee. We believe the best fashion investment is a wardrobe that works harder, longer, and with more joy.
                    </p>
                </div>
            </section>

            {/* ── Values ── */}
            <section className="py-20 bg-[var(--color-blush)]" aria-label="Our values">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-4xl text-[var(--color-plum)]">What We Stand For</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {VALUES.map(v => (
                            <div key={v.title} className="bg-white rounded-[var(--radius-card)] p-8 text-center shadow-sm">
                                <p className="text-3xl mb-4">{v.icon}</p>
                                <h3 className="font-display text-xl text-[var(--color-plum)] mb-3">{v.title}</h3>
                                <p className="font-body text-sm text-[var(--color-taupe)] leading-relaxed">{v.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Team ── */}
            <section className="py-20" aria-label="Our team">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <p className="font-body text-xs tracking-[0.25em] uppercase text-[var(--color-taupe)] mb-2">The people behind Vistraa</p>
                        <h2 className="font-display text-4xl text-[var(--color-plum)]">Meet the Team</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {TEAM.map(member => (
                            <div key={member.name} className="text-center">
                                <div className="relative w-40 h-40 mx-auto mb-5 rounded-full overflow-hidden ring-4 ring-[var(--color-blush)]">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                        sizes="160px"
                                        loading="lazy"
                                    />
                                </div>
                                <h3 className="font-display text-lg text-[var(--color-plum)] mb-0.5">{member.name}</h3>
                                <p className="font-body text-xs text-[var(--color-rose)] tracking-wide uppercase mb-3">{member.role}</p>
                                <p className="font-body text-sm text-[var(--color-taupe)] leading-relaxed">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-16 bg-[var(--color-plum)] text-center" aria-label="Shop CTA">
                <p className="font-body text-xs tracking-[0.3em] uppercase text-white/50 mb-3">Ready to explore?</p>
                <h2 className="font-display text-4xl text-white mb-6">Discover the collection</h2>
                <Link
                    href="/shop"
                    className="inline-block px-8 py-3.5 font-body text-sm bg-white text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors"
                >
                    Shop Now
                </Link>
            </section>
        </div>
    );
}
