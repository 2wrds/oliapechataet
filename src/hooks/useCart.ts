import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, Product, ProductColor } from '../types/shop';

const CART_STORAGE_KEY = 'olya-prints-cart-v1';

export interface HydratedCartItem extends CartItem {
  product: Product;
  lineTotal: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [items]);

  const addItem = useCallback((product: Product, color: ProductColor, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.colorId === color.id,
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          colorId: color.id,
          colorName: color.name,
          colorHex: color.hex,
          quantity,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId: string, colorId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.colorId === colorId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((productId: string, colorId: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.colorId === colorId)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const hydratedItems: HydratedCartItem[] = useMemo(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((item): item is HydratedCartItem => item !== null);
  }, [items]);

  const totalCount = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.quantity, 0),
    [hydratedItems],
  );

  const totalPrice = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [hydratedItems],
  );

  return {
    items: hydratedItems,
    totalCount,
    totalPrice,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
