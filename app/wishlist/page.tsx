import type { Metadata } from 'next';
import WishlistContent from './WishlistContent';

export const metadata: Metadata = {
    title: 'My Wishlist | Vistraa',
    description: 'View your saved pieces and move them to your shopping cart.',
};

export default function WishlistPage() {
    return <WishlistContent />;
}
