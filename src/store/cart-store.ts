"use client";

import { create } from "zustand";
import type { MenuItem } from "@/data/menu";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

type CartActions = {
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "royal-ice-and-spice-cart";

const loadInitialState = (): CartState => {
  if (typeof window === "undefined") {
    return { items: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as CartState;
    if (!Array.isArray(parsed.items)) return { items: [] };
    return parsed;
  } catch {
    return { items: [] };
  }
};

export const useCartStore = create<CartState & CartActions>((set, get) => ({
  ...loadInitialState(),
  addItem: (item) => {
    const state = get();
    const existing = state.items.find((i) => i.id === item.id);
    const next: CartState = existing
      ? {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        }
      : {
          items: [
            ...state.items,
            {
              id: item.id,
              name: item.name,
              price: item.price,
              imageUrl: item.imageUrl,
              quantity: 1
            }
          ]
        };

    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }

    set(next);
  },
  removeItem: (id) => {
    const next: CartState = {
      items: get().items.filter((i) => i.id !== id)
    };
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    set(next);
  },
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      const next: CartState = {
        items: get().items.filter((i) => i.id !== id)
      };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      set(next);
      return;
    }
    const next: CartState = {
      items: get().items.map((i) =>
        i.id === id ? { ...i, quantity } : i
      )
    };
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
    set(next);
  },
  clear: () => {
    const next: CartState = { items: [] };
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    set(next);
  }
}));

