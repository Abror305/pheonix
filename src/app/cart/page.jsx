"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from "react-icons/fi";

function formatNumber(value) {
  const num = Number(value || 0);
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export default function Cart() {
  const { cartItems, removeFromCart, decreaseQuantity, addToCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <FiShoppingBag className="text-gray-400 size-10" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Savat bo'sh</h2>
        <p className="text-gray-500 mt-2">Hali hech narsa qo'shmadingiz</p>
        <button onClick={() => router.push("/")} className="mt-6 px-6 py-2 bg-yellow-400 rounded-full font-bold">
          Xarid qilish
        </button>
      </div>
    );
  }

  const handleOrder = async () => {
    const token = localStorage.getItem("token");
    if (!user || !token) { setShowAuthModal(true); return; }
    if (!user.phoneNumber) { toast.error("Telefon raqam qo‘shing!"); return; }

    setLoading(true);
    try {
      for (const item of cartItems) {
        const payload = {
          username: user.username || "Foydalanuvchi",
          phoneNumber: user.phoneNumber,
          userId: user.id || "",
          product: {
            productId: item._id,
            productName: item.name,
            price: Number(item.optPrice || item.price || 0),
            quantity: item.quantity || 1,
            image: item.selectedImage || (Array.isArray(item.image) ? item.image[0] : item.image),
          },
          description: item.description || "Ma'lumot mavjud emas",
          totalAmount: Number(totalPrice || 0),
          status: "pending",
        };
        await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      toast.success("Buyurtma qabul qilindi! ");
      clearCart();
    } catch (error) {
      toast.error("Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-32 sm:pb-10">
      <div className="max-w-[100%] mx-auto p-3 sm:p-8">
        <h1 className="text-xl sm:text-3xl font-black mb-6 flex items-center gap-2">
          <FiShoppingBag /> Savat ({cartItems.length})
        </h1>

        <div className="space-y-4">
          {cartItems.map((product) => {
            const images = Array.isArray(product.image) ? product.image : ["/placeholder.png"];
            const mainImg = product.selectedImage || images[0];

            return (
              <div key={product._id} className="bg-white rounded-2xl p-3 sm:p-5 shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row gap-4">
                  
                  {/* Visual Section */}
                  <div className="w-full md:w-1/3 space-y-2">
                    <div className="relative w-full aspect-square bg-gray-50 rounded-xl overflow-hidden border">
                      <Image src={mainImg} alt="main" fill className="object-contain p-2" />
                    </div>

                    <div className="flex gap-2 justify-center md:justify-start">
                      {images.slice(0, 3).map((img, i) => (
                        <div key={i} className="relative w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border bg-white hover:scale-105 transition-transform">
                          <Image src={img} alt="sub" fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-gray-900 text-base sm:text-xl leading-tight line-clamp-2">
                          {product.name}
                        </h3>
                        <button onClick={() => removeFromCart(product._id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                          <FiTrash2 size={20} />
                        </button>
                      </div>
                      <p className="text-gray-500 text-xs sm:text-sm mt-1 line-clamp-3">
                        {product.description || "Ma'lumot mavjud emas"}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Bir dona uchun:</p>
                        <p className="font-bold text-gray-800 text-sm sm:text-lg">
                          {formatNumber(product.optPrice || product.price)} <span className="text-[10px]">SUM</span>
                        </p>
                      </div>

                      <div className="flex items-center bg-gray-100 rounded-full p-1 border">
                        <button onClick={() => decreaseQuantity(product._id)} className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:text-red-500"><FiMinus size={14} /></button>
                        <span className="w-10 text-center font-bold text-sm">{product.quantity}</span>
                        <button onClick={() => addToCart(product)} className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:text-green-500"><FiPlus size={14} /></button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed flex justify-between items-center">
                   <span className="text-gray-500 text-xs">Jami:</span>
                   <span className="font-black text-gray-900">
                    {formatNumber((product.optPrice || product.price) * product.quantity)} SUM
                   </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Footer */}
        <div className="hidden sm:flex flex-col items-end mt-10 p-6 bg-white rounded-2xl shadow-md">
          <p className="text-gray-500">Umumiy to'lov:</p>
          <p className="text-3xl font-black text-gray-900">{formatNumber(totalPrice)} SUM</p>
          <button 
            disabled={loading}
            onClick={handleOrder}
            className="mt-4 w-full sm:w-96 py-4 bg-yellow-400 hover:bg-yellow-500 rounded-xl font-black transition-all shadow-lg active:scale-95"
          >
            {loading ? "Yuklanmoqda..." : "BUYURTMA BERISH"}
            {/* heheehehehehehheheheheheh tugadi nakonesss sardoraka */}
          </button>
        </div>
      </div>
    </div>
  );
}