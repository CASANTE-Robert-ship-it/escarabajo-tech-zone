
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "../types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

const STORAGE_KEY = "escarabajo-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Recuperar y validar el carrito guardado.
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);

      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          const validCart = parsed.filter((item): item is CartItem => {
            return (
              item !== null &&
              typeof item === "object" &&
              "product" in item &&
              "quantity" in item &&
              typeof item.quantity === "number" &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0 &&
              item.product !== null &&
              typeof item.product === "object" &&
              typeof item.product.id === "number" &&
              typeof item.product.stock === "number" &&
              item.quantity <= item.product.stock
            );
          });

          setCart(validCart);
        }
      }
    } catch (error) {
      console.error("Error recuperando el carrito:", error);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Guardar el carrito después de recuperar los datos.
  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error guardando el carrito:", error);
    }
  }, [cart, hydrated]);

  // Agregar un producto o aumentar su cantidad.
  function addToCart(product: Product) {
    if (product.stock <= 0) return;

    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                product,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        );
      }

      return [
        ...previousCart,
        {
          product,
          quantity: 1,
        },
      ];
    });
  }

  // Eliminar un producto.
  function removeFromCart(productId: number) {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.product.id !== productId
      )
    );
  }

  // Actualizar la cantidad de un producto.
  function updateQuantity(productId: number, quantity: number) {
    setCart((previousCart) =>
      previousCart
        .map((item) => {
          if (item.product.id !== productId) {
            return item;
          }

          const safeQuantity = Math.max(
            0,
            Math.min(
              Math.floor(quantity),
              item.product.stock
            )
          );

          return {
            ...item,
            quantity: safeQuantity,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  // Vaciar el carrito.
  function clearCart() {
    setCart([]);
  }

  // Calcular unidades totales.
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calcular subtotal.
  const subtotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart debe utilizarse dentro de CartProvider"
    );
  }

  return context;
}
