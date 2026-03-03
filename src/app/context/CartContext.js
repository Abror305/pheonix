"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // LocalStorage'dan yuklash
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      if (stored) {
        setCartItems(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Cart load error:", err);
      localStorage.removeItem("cart");
    }
    setIsLoaded(true);
  }, []);

  // LocalStorage ga yozish
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoaded]);

  // 🔥 Asosiy qo‘shish funksiyasi
  const addToCart = (product, showToast = true) => {
    if (!product) return;

    let isNew = false;

    setCartItems((prev) => {
      const exist = prev.find((item) => item._id === product._id);

      if (exist) {
        // Mavjud mahsulot +1 qilinadi, toast chiqmaydi
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Yangi mahsulot qo‘shilyapti
      isNew = true;
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          optPrice: Number(product.optPrice || product.price || 0),
        },
      ];
    });

    // 🔹 Side effect sifatida toastni renderdan keyin chaqiramiz
    if (isNew && showToast) {
      setTimeout(() => toast.success("Mahsulot savatchaga qo'shildi!"), 0);
    }
  };

  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCartItems([]);

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.optPrice || item.price || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
};