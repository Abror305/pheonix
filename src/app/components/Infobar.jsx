"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FiLogIn, FiLogOut, FiPhone, FiMenu, FiX } from "react-icons/fi";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { name: "Do'kon manzillari", href: "#" },
  { name: "Kompaniya haqida", href: "#" },
  { name: "Xizmatlar", href: "#" },
  { name: "Logotiplar", href: "#" },
  { name: "Yordam", href: "#" },
];

export default function InfoBar() {
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setShowModal(false);
    router.push("/login");
  };

  return (
    <>
      <div className="w-full bg-gray-100 border-b border-gray-200  p-[10px]">
        <div className="max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-12 sm:h-14 flex items-center justify-between gap-2">

            {/* Left: Hamburger + Desktop Nav */}
            <div className="flex items-center gap-4 min-w-0">
              {/* Hamburger – mobile only */}
              <button
                className="lg:hidden p-1.5 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Menu"
              >
                {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-gray-600">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="hover:text-black transition-colors whitespace-nowrap"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Right: Phone numbers + Auth */}
            <div className="flex items-center gap-2 flex-shrink-0">

              {/* Phone icon on mobile */}
              <a
                href="tel:88005514874"
                className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-300 hover:border-yellow-500 transition-colors text-gray-600"
                aria-label="Qo'ng'iroq qilish"
              >
                <FiPhone size={15} />
              </a>

              {/* Desktop phone numbers */}
              <div className="hidden lg:flex items-center gap-4 border-r border-gray-300 pr-4">
                <address className="flex flex-col not-italic items-end leading-tight">
                  <a href="tel:+74951543804" className="font-bold text-[13px] text-gray-900 hover:text-blue-600">
                    +7 495 154-38-04
                  </a>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wide">Moskva</span>
                </address>
                <address className="flex flex-col not-italic items-end leading-tight">
                  <a href="tel:88005514874" className="font-bold text-[13px] text-gray-900 hover:text-blue-600">
                    8 800 551-48-74
                  </a>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wide">Bepul</span>
                </address>
              </div>

              {/* Auth */}
              {user ? (
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-full bg-white border border-gray-300 hover:border-yellow-500 transition-all text-[11px] sm:text-[12px]"
                >
                  <span className="truncate max-w-[80px] sm:max-w-[110px]">{user.phoneNumber || "Profil"}</span>
                  <FiLogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                </button>
              ) : (
                <a
                  href="/login"
                  className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 sm:px-4 rounded-full bg-[#FFD600] hover:bg-[#F5CC00] font-bold text-[12px] sm:text-[13px] text-gray-900 shadow-sm transition-colors whitespace-nowrap"
                >
                  <FiLogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Kirish</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`lg:hidden w-full absolute top-full left-0 bg-white border-t border-gray-200 shadow-md transition-max-height duration-300 overflow-hidden ${
            isMenuOpen ? "max-h-[500px] py-4" : "max-h-0"
          }`}
        >
          <ul className="px-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-gray-700 font-medium py-2 border-b border-gray-100 hover:text-black transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-2 space-y-2">
              <a href="tel:+74951543804" className="flex items-center gap-2 text-gray-800 font-bold text-[14px]">
                <FiPhone size={14} className="text-gray-400" /> +7 495 154-38-04 <span className="text-[11px] text-gray-400 ml-1">Moskva</span>
              </a>
              <a href="tel:88005514874" className="flex items-center gap-2 text-gray-800 font-bold text-[14px]">
                <FiPhone size={14} className="text-gray-400" /> 8 800 551-48-74 <span className="text-[11px] text-gray-400 ml-1">Bepul</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-xs p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-4xl mb-3 text-center flex justify-center"><FiLogOut /></div>
            <h2 className="text-base font-bold text-gray-800 mb-1">Chiqishni xohlaysizmi?</h2>
            <p className="text-sm text-gray-400 mb-5">Hisobingizdan chiqish</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border-2 border-gray-200 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors text-sm"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl font-medium transition-colors text-sm"
              >
                Chiqish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}