import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  addProducts,
  getBasketData,
  removeAllProducts,
  removeOneProducts,
  removeProduct,
} from "@/services/fetchDatas";

// Updated interfaces to match your API structure
export interface IBasketProduct {
  id: number;
  title: string;
  img_url: string;
  description: string;
  price: string;
  type: string;
  created_at: string;
  stock?: number; // Stock məlumatı (optional)
  category: {
    id: number;
    name: string;
    img_url: string;
    description: string;
    created_at: string;
  };
}

export interface IBasketItem {
  id: number;
  title: string;
  price?: string;
  quantity: number;
  total_price: string;
  product: IBasketProduct;
}

export interface IBasketData {
  items: IBasketItem[];
  total: string;
  count: number;
}

interface BasketStore {
  items: IBasketItem[];
  total: string;
  count: number;
  error: string | null;

  fetchBasket: () => Promise<void>;
  addToBasket: (productId: number) => Promise<void>;
  removeFromBasket: (productId: number) => Promise<void>;
  clearBasket: () => Promise<void>;
  decrementFromBasket: (productId: number) => Promise<void>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemById: (productId: number) => IBasketItem | undefined;
  isEmpty: () => boolean;
}

export const useBasketStore = create<BasketStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: "0.00",
      count: 0,
      error: null,

      fetchBasket: async () => {
        try {
          const data = await getBasketData();
          console.log("Basket data:", data);

          // Əgər data IBasketData formatındadırsa
          if (data && typeof data === "object" && "items" in data) {
            const basketData = data as IBasketData;
            set({
              items: Array.isArray(basketData.items) ? basketData.items : [],
              total: basketData.total || "0.00",
              count: basketData.count || 0,
            });
          }
          // Əgər data birbaşa items array-idirsa
          else if (Array.isArray(data)) {
            const items = data as IBasketItem[];
            // Total və count-u hesabla
            const calculatedCount = items.reduce(
              (sum, item) => sum + item.quantity,
              0
            );
            const calculatedTotal = items.reduce((sum, item) => {
              const price = parseFloat(item.product.price) || 0;
              return sum + price * item.quantity;
            }, 0);

            set({
              items: items,
              total: calculatedTotal.toFixed(2),
              count: calculatedCount,
            });
          }
          // Əgər heç nə yoxdursa
          else {
            set({ items: [], total: "0.00", count: 0 });
          }
        } catch (err) {
          console.log("Fetch basket error:", err);
          set({ error: "Səbət yüklənmədi" });
        }
      },

      addToBasket: async (productId: number) => {
        try {
          set({ error: null });

          const response = await addProducts(productId);

          if (response && response.items) {
            const { items, count, total } = response;
            set({
              items: Array.isArray(items) ? items : [],
              total: total || "0.00",
              count: count || 0,
            });
          } else {
            await get().fetchBasket();
          }
        } catch (error) {
          console.error("Add to basket error:", error);
          set({ error: "Məhsul əlavə edilmədi" });
        }
      },

      removeFromBasket: async (productId: number) => {
        try {
          set({ error: null });

          const response = await removeProduct(productId);

          if (response && response.items !== undefined) {
            const { items, count, total } = response;
            set({
              items: Array.isArray(items) ? items : [],
              total: total || "0.00",
              count: count || 0,
            });
          } else {
            await get().fetchBasket();
          }
        } catch (error) {
          console.error("Remove from basket error:", error);
          set({ error: "Məhsul silinmədi" });
        }
      },
      decrementFromBasket: async (productId: number) => {
        try {
          set({ error: null });

          const response = await removeOneProducts(productId);

          if (response && response.items !== undefined) {
            const { items, count, total } = response;
            set({
              items: Array.isArray(items) ? items : [],
              total: total || "0.00",
              count: count || 0,
            });
          } else {
            await get().fetchBasket();
          }
        } catch (error) {
          console.error("Remove from basket error:", error);
          set({ error: "Məhsul silinmədi" });
        }
      },

      clearBasket: async () => {
        try {
          set({ error: null });

          const response = await removeAllProducts();

          if (response && response.items !== undefined) {
            const { items, count, total } = response;
            set({
              items: Array.isArray(items) ? items : [],
              count: count || 0,
              total: total || "0.00",
              error: null,
            });
          } else {
            set({
              items: [],
              count: 0,
              total: "0.00",
              error: null,
            });
          }
        } catch (error) {
          console.error("Clear basket error:", error);
          set({ error: "Səbət təmizlənmədi" });
        }
      },

      getTotalItems: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => {
          const price = parseFloat(item.product.price) || 0;
          return total + price * item.quantity;
        }, 0);
      },

      getItemById: (productId: number) => {
        const { items } = get();
        return items.find((item) => item.product.id === productId);
      },

      isEmpty: () => {
        const { items } = get();
        return items.length === 0;
      },
    }),
    {
      name: "basket-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        total: state.total,
        count: state.count,
      }),
      skipHydration: false,
    }
  )
);

export const useBasket = () => {
  const store = useBasketStore();

  return {
    ...store,
    totalItems: store.getTotalItems(),
    totalPrice: store.getTotalPrice(),
    isEmpty: store.isEmpty(),

    hasItem: (productId: number) => !!store.getItemById(productId),
    getItemQuantity: (productId: number) =>
      store.getItemById(productId)?.quantity || 0,

    formattedTotal: `${store.total} ₼`, // Assuming AZN currency
    formattedPrice: `${store.getTotalPrice().toFixed(2)} ₼`,
  };
};

export const useBasketItems = () => useBasketStore((state) => state.items);
export const useBasketCount = () => useBasketStore((state) => state.count);
export const useBasketTotal = () => useBasketStore((state) => state.total);
export const useBasketError = () => useBasketStore((state) => state.error);
