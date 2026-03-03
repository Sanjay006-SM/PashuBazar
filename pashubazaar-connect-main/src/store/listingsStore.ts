import { create } from 'zustand';
import { livestockListings } from '@/data/livestockListings';
import { petListings } from '@/data/petListings';
import type { LivestockListing, PetListing } from '@/data/types';

interface ListingsState {
  livestockListings: LivestockListing[];
  petListings: PetListing[];
  removedListingIds: string[];
  suspendedListingIds: string[];
  wishlist: string[];
  compareList: string[];
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (id: string) => void;
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  removeListing: (id: string) => void;
  suspendListing: (id: string) => void;
}

export const useListingsStore = create<ListingsState>((set, get) => ({
  livestockListings,
  petListings,
  removedListingIds: [],
  suspendedListingIds: [],
  wishlist: [],
  compareList: [],
  addToWishlist: (id) => set((s) => ({ wishlist: [...s.wishlist, id] })),
  removeFromWishlist: (id) => set((s) => ({ wishlist: s.wishlist.filter((i) => i !== id) })),
  toggleWishlist: (id) => {
    const { wishlist } = get();
    if (wishlist.includes(id)) set({ wishlist: wishlist.filter((i) => i !== id) });
    else set({ wishlist: [...wishlist, id] });
  },
  addToCompare: (id) => set((s) => {
    if (s.compareList.length >= 3 || s.compareList.includes(id)) return s;
    return { compareList: [...s.compareList, id] };
  }),
  removeFromCompare: (id) => set((s) => ({ compareList: s.compareList.filter((i) => i !== id) })),
  clearCompare: () => set({ compareList: [] }),
  removeListing: (id) => set((s) => ({ removedListingIds: [...s.removedListingIds, id] })),
  suspendListing: (id) => set((s) => ({ suspendedListingIds: [...s.suspendedListingIds, id] })),
}));
