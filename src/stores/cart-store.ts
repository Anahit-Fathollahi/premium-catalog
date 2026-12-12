import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/product";

type CartLine = {
  product: Pick<Product, "id" | "title" | "price" | "thumbnail">;
  quantity: number;
};

type CartState = {
  items: CartLine[];
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((line) => line.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((line) =>
                line.product.id === product.id
                  ? { ...line, quantity: line.quantity + 1 }
                  : line,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                product: {
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail: product.thumbnail,
                },
                quantity: 1,
              },
            ],
          };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((line) => line.product.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((line) =>
              line.product.id === id ? { ...line, quantity: Math.max(1, quantity) } : line,
            ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: "atelier-cart" },
  ),
);
