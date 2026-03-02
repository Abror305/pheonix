"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

function useAutoSwiper(len, ms = 4000) {
  const [idx, setIdx] = useState(0);
  const t = useRef(null);

  const go = (i) => {
    if (len === 0) return;
    setIdx((i + len) % len);
    clearInterval(t.current);
    t.current = setInterval(() => setIdx((x) => (x + 1) % len), ms);
  };

  useEffect(() => {
    if (len > 0) {
      t.current = setInterval(() => setIdx((x) => (x + 1) % len), ms);
    }

    return () => clearInterval(t.current);
  }, [len, ms]);

  return [idx, go];
}

export default function Swipper() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/swiper`);

        if (!res.ok) {
          throw new Error("Server error");
        }

        const data = await res.json();
        setSlides(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        console.error("Xatolik:", err);
        setSlides([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  const [idx, go] = useAutoSwiper(slides.length, 5000);

  if (loading) {
    return <div className="flex-1 h-[65vh] bg-gray-200 animate-pulse rounded-2xl" />;
  }

  if (!Array.isArray(slides) || slides.length === 0) return null;

  return (
    <section className="relative flex-1 rounded-2xl overflow-hidden shadow-xl object-cover group h-[65vh]">
      {slides.map((s, i) => (
        <div
          key={s._id || i}
          className={`absolute inset-0 transition-opacity duration-700 object-cover ${i === idx ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.image}
            alt={s.title || "Banner"}
            fill
            priority={i === 0}
            className="object-cover object-center"
          
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-center px-12 text-white">
            <h2 className="text-4xl font-bold whitespace-pre-line leading-tight">{s.title}</h2>
            <p className="mt-4 text-lg text-blue-50 font-medium">{s.description}</p>
          </div>
        </div>
        
      ))}

      <button
        type="button"
        onClick={() => go(idx - 1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all"
        aria-label="Oldingi slayd"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => go(idx + 1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all"
        aria-label="Keyingi slayd"
      >
        ›
      </button>

      <div className="absolute bottom-6 left-12 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            className={`h-2 transition-all duration-300 ${i === idx ? "w-8 bg-yellow-400" : "w-2 bg-white/50"}`}
            aria-label={`Slayd ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

