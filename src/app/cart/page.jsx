"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

function formatNumber(value) {
  const num = Number(value || 0);
  const abs = Math.abs(Math.trunc(num)).toString();
  const formatted = abs.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return num < 0 ? `-${formatted}` : formatted;
}

export default function Cart() {
  const { cartItems, removeFromCart, decreaseQuantity, addToCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="p-16 text-center text-gray-400 text-lg">
        рџ›’ Sizning savat boвЂsh
      </div>
    );
  }

  const handleOrder = async () => {
    const token = localStorage.getItem("token");

    if (!user || !token) {
      toast.error("Iltimos, tizimga kiring!");
      setShowAuthModal(true);
      return;
    }

    // вњ… username boвЂsh boвЂlsa, default qilib phoneNumber ni ishlatish
    const username = user.username?.trim() || user.phoneNumber || "Foydalanuvchi";

    // phoneNumber boвЂsh boвЂlsa, alert
    if (!user.phoneNumber) {
      toast.error("Iltimos, profilingizga telefon raqam qoвЂshing!");
      return;
    }

    setLoading(true);
    try {
      for (const item of cartItems) {
        const payload = {
          username,
          phoneNumber: user.phoneNumber,
          userId: user.id,
          product: {
            productId: item._id,
            productName: item.name || "No name",
            price: Number(item.optPrice || item.price || 0),
            quantity: Number(item.quantity || 1),
            image: item.images?.[0] || "",
          },
          description: "",
          notes: "",
        };

        console.log("Sending order:", payload);

        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/orders`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      toast.success(" Zakazingiz yuborildi! Tez orada admin siz bilan bog'lanadi");
      clearCart();
    } catch (error) {
      console.error("Full Axios error:", error);
      toast.error(
        error.response?.data?.message ||
        error.message ||
        " Zakazda xatolik yuz berdi"
      );  
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">рџ›’ Savat</h1>

      <div className="flex flex-col gap-6">
        {cartItems.map((product, index) => (
          <div
            key={product._id || index}
            className="flex items-center gap-6 bg-white rounded-2xl shadow-lg p-6 border hover:shadow-xl transition"
          >
            <img
              src={product.images?.[0] || "/placeholder.png"}
              alt={product.name || "No name"}
              className="w-28 h-28 object-contain rounded-lg bg-gray-50"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-xl text-gray-800">
                {product.name || "No name"}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Narx: {formatNumber(product.optPrice || Number(product.price) || 0)} СЂ.
              </p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => decreaseQuantity(product._id)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>

                <span className="font-semibold text-lg">
                  {product.quantity || 1}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="font-bold text-lg">
                {formatNumber((product.optPrice || Number(product.price) || 0) * (product.quantity || 1))} СЂ.
              </p>

              <button
                onClick={() => removeFromCart(product._id)}
                className="text-red-500 hover:text-red-700 text-sm mt-2"
              >
                OвЂchirish
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-right border-t pt-6">
        <p className="text-2xl font-bold">
          Jami: {formatNumber(totalPrice || 0)} СЂ.
        </p>

        <button
          onClick={handleOrder}
          disabled={loading}
          className={`mt-4 px-8 py-3 bg-yellow-400 hover:bg-yellow-500 rounded-xl font-semibold shadow-md transition ${loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
        >
          {loading ? "Yuborilmoqda..." : "Buyurtma berish"}
        </button>
      </div>

      {/* рџ”Ґ Login/Register modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-96 text-center">
            <h2 className="text-xl font-bold mb-4">Tizimga kiring</h2>
            <button
              onClick={() => router.push("/login")}
              className="w-full bg-black text-white py-2 rounded mb-2"
            >
              Login
            </button>
            <button
              onClick={() => router.push("/register")}
              className="w-full border py-2 rounded mb-2"
            >
              Register
            </button>
            <button
              onClick={() => setShowAuthModal(false)}
              className="mt-4 text-sm text-gray-500 underline"
            >
              Bekor qilish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
