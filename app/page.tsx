import type { Metadata } from 'next';
import { getAllProducts, getFeaturedProducts } from '@/lib/products';
import HomeContent from './HomeContent';

export const metadata: Metadata = {
  title: 'Vistraa — Women\'s Clothing & Accessories',
  description:
    'Shop Vistraa\'s curated collections of women\'s clothing and accessories. Elegant dresses, tops, co-ords — crafted with intention.',
};

export default async function HomePage() {
  const [featured, allProducts] = await Promise.all([
    getFeaturedProducts(),
    getAllProducts(),
  ]);

  return <HomeContent featured={featured} allProducts={allProducts} />;
}
