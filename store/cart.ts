import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/types/product';

interface CartState {
    items: CartItem[];
    isOpen: boolean;

    // Actions
    openCart: () => void;
    closeCart: () => void;
    addItem: (product: Product, size: string, color: string) => void;
    removeItem: (productId: string, size: string, color: string) => void;
    updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
    clearCart: () => void;

    // Derived
    itemCount: () => number;
    subtotal: () => number;
}

const itemKey = (productId: string, size: string, color: string) =>
    `${productId}__${size}__${color}`;

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            addItem: (product, size, color) => {
                const key = itemKey(product.id, size, color);
                const existing = get().items.find(
                    i => itemKey(i.product.id, i.size, i.color) === key,
                );
                if (existing) {
                    set(state => ({
                        items: state.items.map(i =>
                            itemKey(i.product.id, i.size, i.color) === key
                                ? { ...i, quantity: i.quantity + 1 }
                                : i,
                        ),
                    }));
                } else {
                    set(state => ({
                        items: [...state.items, { product, size, color, quantity: 1 }],
                    }));
                }
                set({ isOpen: true }); // auto-open drawer when adding
            },

            removeItem: (productId, size, color) => {
                const key = itemKey(productId, size, color);
                set(state => ({
                    items: state.items.filter(
                        i => itemKey(i.product.id, i.size, i.color) !== key,
                    ),
                }));
            },

            updateQuantity: (productId, size, color, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(productId, size, color);
                    return;
                }
                const key = itemKey(productId, size, color);
                set(state => ({
                    items: state.items.map(i =>
                        itemKey(i.product.id, i.size, i.color) === key ? { ...i, quantity } : i,
                    ),
                }));
            },

            clearCart: () => set({ items: [] }),

            itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
            subtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
        }),
        {
            name: 'vistraa-cart',
            // Don't persist UI state (isOpen)
            partialize: state => ({ items: state.items }),
        },
    ),
);
