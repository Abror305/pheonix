"use client";

import { useState } from "react";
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
  const [wished, setWished] = useState(false);

  if (!product) return null;

  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : ["/placeholder.png"];

  return (
    <article
      style={{
        width: "320px",
        background: "#fff",
        borderRadius: "12px",
        overflow: "hidden",
        fontFamily: "'Segoe UI', Arial, sans-serif",
        boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.3s, transform 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <Link href={`/products/${product._id}`} style={{ textDecoration: "none" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "360px",
            background: "#f9f9f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={images[activeIndex]}
            alt={product.name || "Mahsulot rasmi"}
            loading="lazy"
            decoding="async"
            style={{
              width: "95%",
              height: "95%",
              objectFit: "contain",
              borderRadius: "10px",
              transition: "transform 0.3s",
            }}
          />

          {product.isNew && (
            <span
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                background: "linear-gradient(135deg, #4caf50, #66bb6a)",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "700",
                padding: "4px 10px",
                borderRadius: "4px",
                zIndex: 2,
              }}
            >
              yangi
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setWished((w) => !w);
            }}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "3px",
              zIndex: 2,
            }}
            title="Tanlanganlar"
            aria-label="Tanlanganlarga qo'shish"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={wished ? "#e53935" : "none"}
              stroke={wished ? "#e53935" : "#999"}
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
      </Link>

      {images.length > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "8px",
            padding: "8px 12px",
            flexWrap: "nowrap",
          }}
        >
          {images.slice(0, 4).map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${product.name || "Mahsulot"} preview ${i + 1}`}
              loading="lazy"
              decoding="async"
              onClick={() => setActiveIndex(i)}
              style={{
                width: "65px",
                height: "65px",
                objectFit: "cover",
                borderRadius: "6px",
                border: activeIndex === i ? "2px solid #f5a623" : "1px solid #ddd",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            />
          ))}
        </div>
      )}

      <div style={{ padding: "12px 14px 14px" }}>
        <Link href={`/products/${product._id}`} style={{ textDecoration: "none" }}>
          <p
            style={{
              fontSize: "14px",
              color: "#222",
              lineHeight: "1.4",
              margin: "0 0 10px",
              fontWeight: "500",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.name}
          </p>
        </Link>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <div>
            <p style={{ fontSize: "13px", color: "#444", margin: "0 0 3px", fontWeight: "500" }}>
              Optom:{" "}
              <span style={{ fontWeight: "700", color: "#111" }}>
                {formatNumber(product.optPrice)} r.
              </span>
            </p>
            <p style={{ fontSize: "11px", color: "#999", margin: 0, textDecoration: "line-through" }}>
              Roznitsa: {formatNumber(product.retailPrice)} r.
            </p>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            style={{
              flexShrink: 0,
              background: "#f5a623",
              border: "none",
              borderRadius: "4px",
              color: "#fff",
              fontSize: "13px",
              fontWeight: "600",
              padding: "8px 12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              whiteSpace: "nowrap",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e6951a";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f5a623";
              e.currentTarget.style.transform = "scale(1)";
            }}
            aria-label={`${product.name || "Mahsulot"} savatchaga qo'shish`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Savatchaga
          </button>
        </div>
      </div>
    </article>
  );
}

