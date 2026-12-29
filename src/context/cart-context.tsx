"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { CategorySlug, Product } from "@/types/storefront";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: CategorySlug;
  setSelectedCategory: (cat: CategorySlug) => void;
}

const STORAGE_KEY = "techvive_cart_v1";
const CART_EVENT = "techvive-cart-change";

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getCartSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerCartSnapshot(): string {
  return "[]";
}

function writeCartSnapshot(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(rawCart) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawCart]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>("all");

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      const existing = items.find((i) => i.product.id === product.id);
      const next = existing
        ? items.map((i) =>
            i.product.id === product.id
              ? {
                  ...i,
                  quantity: Math.min(i.quantity + quantity, product.stock),
                }
              : i
          )
        : [...items, { product, quantity: Math.min(quantity, product.stock) }];
      writeCartSnapshot(next);
      setIsCartOpen(true);
    },
    [items]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      writeCartSnapshot(items.filter((i) => i.product.id !== productId));
    },
    [items]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        writeCartSnapshot(items.filter((i) => i.product.id !== productId));
        return;
      }
      writeCartSnapshot(
        items.map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.min(quantity, i.product.stock) }
            : i
        )
      );
    },
    [items]
  );

  const clearCart = useCallback(() => {
    writeCartSnapshot([]);
  }, []);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.subtotal += item.product.price * item.quantity;
        return acc;
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        setCartOpen: setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
