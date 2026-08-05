import type { Metadata } from 'next';
import CartContent from './CartContent';

export const metadata: Metadata = {
    title: 'Shopping Bag | Vistraa',
    description: 'Review the items in your Vistraa shopping bag and proceed to checkout.',
};

export default function CartPage() {
    return <CartContent />;
}
