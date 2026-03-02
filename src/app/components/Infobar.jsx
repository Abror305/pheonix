"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FiLogIn, FiLogOut, FiPhone } from "react-icons/fi";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  "Do'kon manzillari",
  "Kompaniya haqida",
  "Xizmatlar",
  "Logotiplar",
  "Yordam",
];

export default function InfoBar() {
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    logout();       // AuthContext'dan logout funksiyasi chaqiriladi
    setShowModal(false);
    router.push("/login"); // login sahifasiga yo'naltirish
  };

  return (
    <div className="w-full bg-gray-100 p-2 ">
      <div className="max-w-[90%] mx-auto px-6">
        <div className="h-11 flex items-center justify-between">

          {/* Chapdagi nav linklar */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] text-gray-700">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((t) => (
                <li key={t}>
                  <a href="#" className="whitespace-nowrap hover:text-black transition-colors">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* O'ngdagi telefonlar va login */}
          <div className="flex items-center gap-8 ml-auto">

            {/* Telefon 1 */}
            <address className="hidden md:flex flex-col items-start leading-tight not-italic">
              <a href="tel:+74951543804" className="font-bold text-[15px] text-gray-900 tracking-tight hover:underline">
                +7 495 154 38 04
              </a>
              <span className="text-[11px] text-gray-500">
                Moskva bo'yicha qo'ng'iroqlar 8:00-20:00
              </span>
            </address>

            {/* Telefon 2 */}
            <address className="hidden md:flex flex-col items-start leading-tight not-italic">
              <a href="tel:88005514874" className="font-bold text-[15px] text-gray-900 tracking-tight hover:underline">
                8 800 551 48 74
              </a>
              <span className="text-[11px] text-gray-500">
                Rossiya bo'yicha – bepul
              </span>
            </address>

            {/* Login / Logout */}
            {user ? (
              <span
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-2xl bg-[#FFD600] hover:bg-[#FFC800] active:scale-95 transition-all duration-200 shadow-[0_2px_8px_rgba(255,214,0,0.35)] cursor-pointer"
                title="Logout"
              >
                <FiPhone className="w-4 h-4 text-gray-900" />
                <span className="text-gray-900 font-bold text-[13px] tracking-wide">
                  +{user.phoneNumber || user.phone || user.phonenumber}
                </span>
                <FiLogOut className="w-4 h-4 text-gray-900" />
              </span>
            ) : (
              <a
                href="/login"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-2xl bg-[#FFD600] hover:bg-[#FFC800] active:scale-95 transition-all duration-200 shadow-[0_2px_8px_rgba(255,214,0,0.35)] text-gray-900 font-bold text-[13px] tracking-wide whitespace-nowrap"
              >
                <FiLogIn className="w-4 h-4 text-gray-900" />
                Войти
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50">
          <div className="bg-white rounded-xl p-6 w-[90%] max-w-sm text-center shadow-lg">
            <h2 className="text-lg font-bold mb-4 text-red-600">Akkauntingizdan chiqmoqchimisiz?</h2>
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors"
              >
                Ha
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition-colors"
              >
                Yo'q
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}