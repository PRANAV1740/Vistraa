import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
    ids: string[];
    toggle: (productId: string) => void;
    isWishlisted: (productId: string) => boolean;
    clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            ids: [],

            toggle: (productId) => {
                const current = get().ids;
                if (current.includes(productId)) {
                    set({ ids: current.filter(id => id !== productId) });
                } else {
                    set({ ids: [...current, productId] });
                }
            },

            isWishlisted: (productId) => get().ids.includes(productId),

            clear: () => set({ ids: [] }),
        }),
        { name: 'vistraa-wishlist' },
    ),
);
