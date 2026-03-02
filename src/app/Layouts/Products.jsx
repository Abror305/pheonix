"use client";

import { useState, useRef } from "react";
import { useCart } from "../context/CartContext";
import Link from "next/link";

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

  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : ["/placeholder.png"];

  // Switch image based on mouse X position across the card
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
    <article className="group flex flex-col w-[100%]  bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">

      <Link href={`/products/${product._id}`} className="block relative bg-gray-50">

        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1 ">
          <span className="text-gray-300 hover:text-gray-500 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/>
            </svg>
          </span>
        </div>

        {product.isNew && (
          <span className="absolute top-2 left-2 z-10 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            yangi
          </span>
        )}

        <div
          ref={imgRef}
          className="w-full aspect-square flex items-center justify-center p-4"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src={images[activeIndex]}
            alt={product.name || "Mahsulot rasmi"}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain transition-opacity duration-150"
          />
        </div>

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

      <div className="flex flex-col flex-1 px-3 pt-3 pb-3 gap-2">
        <Link href={`/products/${product._id}`} className="no-underline">
          <p className=" font-semibold text-black text-2xl  leading-snug line-clamp-2">
            {product.name}
          </p>
        </Link>

        <div>
          <p>
            {product?.description}
          </p>
        </div>

        <div className="flex items-end justify-between gap-2 mt-auto">
          <div>
            <p className="text-sm font-bold text-gray-700">
              Narxi: <span className="font-bold text-green-500">{formatNumber(product.optPrice)} sum</span>
            </p>
           
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center cursor-pointer gap-1.5 bg-yellow-400 hover:bg-yellow-500 active:scale-95 text-white text-xs font-bold px-3 py-2 rounded transition-all duration-200 whitespace-nowrap "
            aria-label={`${product.name || "Mahsulot"} savatchaga qo'shish`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Savatchaga
          </button>
        </div>
      </div>
    </article>
  );
}