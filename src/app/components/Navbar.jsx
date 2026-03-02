"use client";

import { useState } from "react";
import { Search, BarChart2, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductsContext";
import Link from "next/link";

export default function Navbar({ products: productsProp }) {
  const { totalCount } = useCart();
  const { products: productsFromContext = [] } = useProducts() || {};
  const products = Array.isArray(productsProp)
    ? productsProp
    : Array.isArray(productsFromContext)
      ? productsFromContext
      : [];

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    const filtered = products
      .filter((p) => (p?.name || "").toLowerCase().includes(value.toLowerCase()))
      .slice(0, 5);

    setResults(filtered);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200" aria-label="Main navigation">
      <div className="h-[80px] flex items-center gap-8 px-6 max-w-[95%] mx-auto">
        <div className="shrink-0">
          <Link href="/" aria-label="Spej Odejda bosh sahifa">
            <Image src="/images/logo.webp" width={300} height={105} alt="Spej Odejda logo" priority />
          </Link>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="relative w-full max-w-[680px]">
            <input
              type="search"
              placeholder="Mahsulotni qidiring"
              value={query}
              onChange={handleSearch}
              className="w-full h-[44px] rounded-full border border-gray-300 pl-5 pr-14 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Mahsulot qidirish"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              aria-label="Qidirish"
            >
              <Search size={19} />
            </button>

            {results.length > 0 && (
              <div className="absolute top-[50px] w-full bg-white border border-gray-300 rounded-md shadow-md z-50">
                {results.map((product) => (
                  <Link
                    key={product._id}
                    href={`/products/${product._id}`}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    onClick={() => {
                      setQuery("");
                      setResults([]);
                    }}
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-7 ml-auto">
          <ActionItem href="/compare" icon={<BarChart2 size={24} />} label="Tahsilot" />
          <ActionItem href="/cart" icon={<ShoppingCart size={24} />} label="Savatcha" count={totalCount} />
        </div>
      </div>
    </nav>
  );
}

function ActionItem({ icon, label, href, count }) {
  return (
    <Link
      href={href}
      className="relative flex flex-col items-center text-gray-700 hover:text-black"
      aria-label={label}
    >
      {icon}
      <span className="text-xs">{label}</span>
      {count > 0 && (
        <span className="absolute -top-2 -right-3 bg-yellow-400 text-xs font-bold px-2 rounded-full">
          {count}
        </span>
      )}
    </Link>
  );
}

