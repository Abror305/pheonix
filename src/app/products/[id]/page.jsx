"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";
import axios from "axios";
import { ShoppingCart } from "lucide-react";

function formatNumber(value) {
  const num = Number(value || 0);
  const abs = Math.abs(Math.trunc(num)).toString();
  const formatted = abs.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return num < 0 ? `-${formatted}` : formatted;
}

export default function ProductPage() {
  const { addToCart } = useCart();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;

    const getProduct = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/product`);
        const products = Array.isArray(res.data?.data) ? res.data.data : [];
        const found = products.find((p) => p._id === id);
        setProduct(found || null);
        setActiveIndex(0);
      } catch (error) {
        console.error("Xatolik:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafaf9]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm tracking-widest uppercase">Loading</p>
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafaf9]">
        <p className="text-red-400 text-xl">maxsulot topilmadi</p>
      </div>
    );

  // Barcha rasmlarni array ga o'girish
  const images = Array.isArray(product.image)
    ? product.image.filter(Boolean)
    : product.image
      ? [product.image]
      : ["/placeholder.png"];

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* ===== CHAP: Galereya ===== */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex flex-col gap-4 w-28 shrink-0"> {/* kattaroq thumbnail */}
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`relative w-28 h-28 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      i === activeIndex
                        ? "border-gray-900 shadow-md scale-105"
                        : "border-gray-200 opacity-60 hover:opacity-100 hover:border-gray-400"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Asosiy rasm */}
            <div className="flex-1 aspect-square bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative">
              <Image
                src={images[activeIndex]}
                alt={product.name || "Product"}
                fill
                className="object-contain p-6 transition-opacity duration-300"
              />

              {/* Rasm sanasi */}
              {images.length > 1 && (
                <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                  {activeIndex + 1} / {images.length}
                </div>
              )}
            </div>
          </div>

          {/* ===== O'NG: Ma'lumotlar ===== */}
          <div className="flex flex-col gap-6 pt-2">
            <div>
              <p className="text-xs text-gray-400 tracking-widest uppercase mb-2">
                {product.category || "Product"}
              </p>
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>
            </div>

            <div className="h-px bg-gray-100" />

            <p className="text-gray-500 leading-relaxed text-sm">
              {product.description}
            </p>

            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-emerald-500">
                {formatNumber(product.price || 0)}
              </span>
              <span className="text-lg text-gray-400 mb-1">р.</span>
            </div>

            {/* Stock status */}
            {product.stock !== undefined && (
              <p className={`text-sm font-medium ${product.stock > 0 ? "text-emerald-500" : "text-red-400"}`}>
                {product.stock > 0 ? `✓ В наличии (${product.stock} шт.)` : "✗ Нет в наличии"}
              </p>
            )}

            <div className="h-px bg-gray-100" />

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-all duration-300 ${
                added
                  ? "bg-emerald-500 text-white scale-95"
                  : "bg-yellow-400 hover:bg-yellow-600 text-white active:scale-95"
              }`}
            >
              {added ? (
                <>
                  <span className="font-bold">✓</span>
                  <span>savatchaga qoshildi</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>savatchaga qoshish</span>
                </>
              )}
            </button>

            {/* Mobile: thumbnail dots */}
            {images.length > 1 && (
              <div className="flex gap-2 justify-center md:hidden">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeIndex ? "bg-gray-900 w-6" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
