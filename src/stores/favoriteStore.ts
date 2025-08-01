import { IProducts } from "@/interface";
import { addFavorites, getFavorites } from "@/services/fetchDatas";
import toast from "react-hot-toast";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface FavoriteStore {
  favorites: IProducts[];
  error: string | null;

  fetchFavorites: () => Promise<void>;
  toggleFavorite: (product: IProducts) => Promise<void>;
  isFavorite: (id: number) => boolean;
  clearFavorites: () => void;
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      error: null,

      fetchFavorites: async () => {
        try {
          const res = await getFavorites();
          set({ favorites: res || [], error: null });
        } catch (error) {
          console.error("Fetch favorites error:", error);
          set({ error: "Favoritlər yüklənmədi" });
        }
      },

      toggleFavorite: async (product) => {
        try {
          await addFavorites(product.id);
          const exists = get().favorites.some((item) => item.id === product.id);

          if (exists) {
            set({
              favorites: get().favorites.filter((item) => item.id !== product.id),
              error: null,
            });
            toast.success("Favoritlərdən çıxarıldı!");
          } else {
            set({ favorites: [...get().favorites, product], error: null });
            toast.success("Favoritlərə əlavə edildi!");
          }
        } catch (error) {
          console.error("Toggle favorite error:", error);
          set({ error: "Favorit əməliyyatı uğursuz oldu" });
          toast.error("Favorit əməliyyatı uğursuz oldu 🥲");
        }
      },

      isFavorite: (id) => get().favorites.some((item) => item.id === id),

      clearFavorites: () => {
        set({ favorites: [], error: null });
      },
    }),
    {
      name: "favorites-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites }),
      skipHydration: false,
    }
  )
);

export const useFavorites = () => useFavoriteStore((state) => state.favorites);
export const useFavoritesError = () => useFavoriteStore((state) => state.error);
