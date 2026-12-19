"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from "react";
import { telegramLink } from "@/lib/contacto";
import { CheckoutDialog } from "@/components/shop/cart/CheckoutDialog";

/** Carrito sin cuenta: vive en el navegador (localStorage). El servidor recalcula precios al pagar. */
const CLAVE = "v1tr0_carrito";

/** Consulta por Telegram con el interés ya redactado (usado por promociones de paquetes). */
export function pedirPorTelegram(interes: string) {
  window.open(telegramLink(`${interes} (tienda v1tr0.com)`), "_blank", "noopener,noreferrer");
}

interface CartItem {
  id: string;
  productId: string;
  name: string | null;
  slug: string | null;
  quantity: number;
  priceSnapshot: string;
  image: string[] | null;
  productType: string | null;
}

interface CartContextType {
  cart: CartItem[];
  /** Devuelve `true` si quedó en el carrito (para mostrar el aviso de "agregado"). */
  addToCart: (productId: string, productName?: string) => Promise<boolean>;
  /** Abre el formulario de datos de envío; el pago se inicia desde ahí. */
  checkout: () => Promise<void>;
  checkingOut: boolean;
  checkoutError: string | null;
  dismissCheckoutError: () => void;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: number;
  loading: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const MAX = 99;

function leer(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    return Array.isArray(raw) ? raw.filter((i) => i && typeof i.productId === "string" && Number.isInteger(i.quantity)) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    setCart(leer());
    setLoading(false);
    // Sincroniza entre pestañas y cuando la confirmación vacía el carrito.
    const sync = (e: StorageEvent) => { if (e.key === CLAVE) setCart(leer()); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const guardar = useCallback((next: CartItem[]) => {
    setCart(next);
    try { localStorage.setItem(CLAVE, JSON.stringify(next)); } catch { /* modo privado */ }
  }, []);

  const addToCart = async (productId: string, productName?: string) => {
    const existente = cart.find((i) => i.productId === productId);
    if (existente) {
      guardar(cart.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(MAX, i.quantity + 1) } : i)));
      return true;
    }
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      const p = (data.products ?? []).find((x: any) => x.id === productId);
      if (!p) return false;
      guardar([...cart, {
        id: p.id, productId: p.id, name: p.name ?? productName ?? null, slug: p.slug ?? null, quantity: 1,
        priceSnapshot: String(p.price), image: p.images ?? null, productType: p.productType ?? null,
      }]);
      return true;
    } catch {
      return false;
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) return guardar(cart.filter((i) => i.id !== itemId));
    guardar(cart.map((i) => (i.id === itemId ? { ...i, quantity: Math.min(MAX, quantity) } : i)));
  };
  const removeItem = async (itemId: string) => guardar(cart.filter((i) => i.id !== itemId));
  const clearCart = async () => guardar([]);

  const checkout = async () => { if (cart.length) setFormOpen(true); };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  useEffect(() => {
    const handleToggleCart = () => toggleCart();
    window.addEventListener("toggleCart", handleToggleCart);
    return () => window.removeEventListener("toggleCart", handleToggleCart);
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart, addToCart, updateQuantity, removeItem, clearCart,
        checkout, checkingOut: false, checkoutError: null, dismissCheckoutError: () => {},
        totalItems, loading, isCartOpen, openCart, closeCart, toggleCart,
      }}
    >
      {children}
      {formOpen && (
        <CheckoutDialog
          items={cart}
          onClose={() => setFormOpen(false)}
        />
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
