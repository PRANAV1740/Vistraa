import { notFound } from 'next/navigation';
import type { Metadata, ResolvingMetadata } from 'next';
import { getProductBySlug, getProductsByCategory } from '@/lib/products';
import ProductDetail from './ProductDetail';

export const revalidate = 3600; // revalidate at most every hour

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata(
    props: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const params = await props.params;
    const product = await getProductBySlug(params.slug);

    if (!product) {
        return { title: 'Product Not Found | Vistraa' };
    }

    return {
        title: `${product.name} | Vistraa`,
        description: product.shortDescription,
        openGraph: {
            images: [{ url: product.images[0] }],
        },
    };
}

export default async function ProductPage(props: Props) {
    const params = await props.params;
    const product = await getProductBySlug(params.slug);

    if (!product) {
        notFound();
    }

    // Fetch related products (same category, excluding current product)
    const categoryProducts = await getProductsByCategory(product.category);
    const related = categoryProducts.filter((p) => p.id !== product.id).slice(0, 4);

    return (
        <ProductDetail product={product} relatedProducts={related} />
    );
}
