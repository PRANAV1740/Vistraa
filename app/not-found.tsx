import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found.',
    robots: { index: false, follow: false },
};

export default function NotFoundPage() {
    return (
        <div className="bg-[var(--color-cream)] min-h-[70vh] flex items-center justify-center px-4">
            <div className="text-center max-w-md">
                {/* Decorative image */}
                <div className="relative w-48 h-48 mx-auto mb-8 rounded-full overflow-hidden opacity-70">
                    <Image
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop&q=80"
                        alt="A woman looking thoughtful"
                        fill
                        className="object-cover"
                        sizes="192px"
                    />
                </div>

                <p className="font-body text-6xl font-light text-[var(--color-taupe)] mb-2 tracking-widest">404</p>
                <h1 className="font-display text-4xl text-[var(--color-plum)] mb-4">
                    Nothing Here
                </h1>
                <p className="font-body text-sm text-[var(--color-taupe)] leading-relaxed mb-8">
                    The page you&apos;re looking for seems to have wandered off — like a great outfit you saw once and can&apos;t find again. Let&apos;s get you back on track.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        href="/shop"
                        className="inline-flex items-center justify-center px-8 py-3.5 font-body text-sm bg-[var(--color-plum)] text-white rounded hover:bg-[var(--color-rose)] transition-colors duration-200"
                    >
                        Shop the Collection
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center px-8 py-3.5 font-body text-sm border border-[var(--color-plum)] text-[var(--color-plum)] rounded hover:bg-[var(--color-blush)] transition-colors duration-200"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
