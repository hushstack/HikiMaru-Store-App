import { create } from 'zustand';
import { products } from '@/features/home/mock';
import type { Product } from '@/features/home/types';

type FavoriteStore = {
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
};

const initialFavoriteIds = ['sprite', 'diet-coke', 'apple-juice', 'coke', 'pepsi'];

export const useFavoriteStore = create<FavoriteStore>((set, get) => ({
  favorites: initialFavoriteIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product)),
  toggleFavorite: (product) =>
    set((state) => {
      if (state.favorites.some((item) => item.id === product.id)) {
        return { favorites: state.favorites.filter((item) => item.id !== product.id) };
      }

      return { favorites: [...state.favorites, product] };
    }),
  isFavorite: (productId) => get().favorites.some((product) => product.id === productId),
}));
