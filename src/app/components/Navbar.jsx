"use client";

import { useState, useRef } from "react";
import { Search, BarChart2, ShoppingCart, Menu, X, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductsContext";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({ products: productsProp }) {
  const { totalCount } = useCart();
  const { products: productsFromContext = [] } = useProducts() || {};
  const products = Array.isArray(productsProp) ? productsProp : productsFromContext;

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) return setResults([]);
    
    const filtered = products
      .filter((p) => (p?.name || "").toLowerCase().includes(value.toLowerCase()))
      .slice(0, 6);
    setResults(filtered);
  };

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md  border-b border-gray-100 shadow-sm">
      <div className="h-[80px] flex items-center justify-between gap-6 px-4 sm:px-8 max-w-[90%] mx-auto">
        
        {/* Logo */}
        <Link href="/" className="shrink-0 transition-transform active:scale-95">
          <Image src="/images/logo.webp" width={250} height={100} alt="Logo" priority />
        </Link>

        {/* Desktop Search */}
        <div className="hidden sm:flex flex-1 justify-center relative group">
          <div className={`relative w-full max-w-[500px] transition-all duration-300 ${isFocused ? 'max-w-[550px]' : ''}`}>
            <input
              type="text"
              placeholder="Mahsulotlarni izlash..."
              value={query}
              onChange={handleSearch}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              className="w-full h-[45px] rounded-2xl border-2 border-gray-100 bg-gray-50/50 pl-12 pr-10 text-sm transition-all focus:bg-white focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/10 outline-none"
            />
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-yellow-500' : 'text-gray-400'}`} size={20} />
            
            {query && (
              <button onClick={() => {setQuery(""); setResults([]);}} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors">
                <X size={18} />
              </button>
            )}

            {/* Results Dropdown */}
            <AnimatePresence>
              {isFocused && results.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-[55px] left-0 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[600]"
                >
                  <div className="p-2">
                    {results.map((product) => (
                      <Link
                        key={product._id}
                        href={`/products/${product._id}`}
                        className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-yellow-50 group/item transition-colors"
                      >
                        <span className="text-gray-700 font-medium">{product.name}</span>
                        <ChevronRight size={16} className="text-gray-300 group-hover/item:text-yellow-600 transition-transform group-hover/item:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <div className="hidden md:block">
            <ActionItem href="/compare" icon={<BarChart2 size={24} strokeWidth={1.5} />} label="Taqqoslash" />
          </div>
          <ActionItem href="/cart" icon={<ShoppingCart size={24} strokeWidth={1.5} />} label="Savatcha" count={totalCount} />
          
          <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden p-2.5 rounded-xl bg-gray-50 text-gray-700 active:scale-90 transition-all">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

function ActionItem({ icon, label, href, count }) {
  return (
    <Link href={href} className="group relative flex flex-col items-center gap-1 text-gray-600 hover:text-black transition-colors">
      <div className="relative p-1">
        {icon}
        {count > 0 && (
          <span className="absolute -top-1 -right-2 bg-yellow-400 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
            {count}
          </span>
        )}
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-wider">{label}</span>
    </Link>
  );
}
