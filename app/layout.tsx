import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Vistraa',
    default: 'Vistraa — Women\'s Clothing & Accessories',
  },
  description:
    'Vistraa — a curated collection of women\'s clothing and accessories. Shop elegant dresses, tops, co-ords, and accessories crafted with intention.',
  keywords: ['women fashion', 'clothing', 'accessories', 'dresses', 'vistraa', 'Indian fashion'],
  openGraph: {
    title: 'Vistraa — Women\'s Clothing & Accessories',
    description: 'Curated fashion for the woman who moves through the world with intention.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Vistraa',
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://vistraa.com'), // TODO: update with production domain
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        {/* Top padding to offset fixed nav (announcement bar ~28px + nav 64px) */}
        <main id="main-content" className="flex-1 pt-[92px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
