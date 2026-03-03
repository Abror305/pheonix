"use client";

import { useState, useRef } from "react";
import { useCart } from "../context/CartContext";
import Link from "next/link";
import Image from "next/image";

function formatNumber(value) {
  const num = Number(value || 0);
  const abs = Math.abs(Math.trunc(num)).toString();
  const formatted = abs.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return num < 0 ? `-${formatted}` : formatted;
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const imgRef = useRef(null);

  if (!product) return null;

  // Product image array
  const images =
    Array.isArray(product.image) && product.image.length > 0
      ? product.image.filter(Boolean)
      : ["/placeholder.png"]; // fallback

  // Mouse hover to switch image
  const handleMouseMove = (e) => {
    if (images.length < 2) return;
    const { left, width } = imgRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const idx = Math.min(
      Math.floor((x / width) * images.length),
      images.length - 1
    );
    setActiveIndex(idx);
  };

  const handleMouseLeave = () => setActiveIndex(0);

  return (
    <article className="group flex flex-col w-[100%] bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">

      <Link href={`/products/${product._id}`} className="block relative bg-gray-50">
        {/* New badge */}
        {product.isNew && (
          <span className="absolute top-2 left-2 z-10 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            yangi
          </span>
        )}

        {/* Image container */}
        <div
          ref={imgRef}
          className="w-full aspect-square flex items-center justify-center p-4"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={images[activeIndex]}
            alt={product.name || "Mahsulot rasmi"}
            width={300}
            height={300}
            className="w-full h-full object-contain transition-opacity duration-150"
            onError={(e) => e.currentTarget.src = "/placeholder.png"} // fallback
          />
        </div>

        {/* Dots for multiple images */}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
            {images.map((_, i) => (
              <span
                key={i}
                className={`block rounded-full transition-all duration-200 ${
                  i === activeIndex ? "w-4 h-1.5 bg-yellow-400" : "w-1.5 h-1.5 bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}

        <div className="w-full h-1 bg-yellow-400" />
      </Link>

      {/* Product info */}
      <div className="flex flex-col flex-1 px-3 pt-3 pb-3 gap-2">
        <Link href={`/products/${product._id}`} className="no-underline">
          <p className="font-semibold text-black text-2xl leading-snug line-clamp-2">
            {product.name}
          </p>
        </Link>

        <p className="text-gray-500 text-sm line-clamp-3">{product.description}</p>

        <div className="flex items-end justify-between gap-2 mt-auto">
          <p className="text-sm font-bold text-gray-700">
            Narxi: <span className="text-green-500">{formatNumber(product.price)} sum</span>
          </p>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 active:scale-95 text-white text-xs font-bold px-3 py-2 rounded transition-all duration-200 whitespace-nowrap"
            aria-label={`${product.name || "Mahsulot"} savatchaga qo'shish`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Savatchaga
          </button>
        </div>
      </div>
    </article>
  );
}