"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FiLogIn, FiLogOut, FiPhone, FiMail, FiMapPin, FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  "Do'kon manzillari",
  "Kompaniya haqida",
  "Xizmatlar",
  "Logotiplar",
  "Yordam",
  "SKV SIZ",
];

const SOCIALS = [
  { name: "Instagram", icon: <FiInstagram />, link: "https://instagram.com/14.Bakhromovv" },
  { name: "Twitter", icon: <FiTwitter />, link: "https://twitter.com" },
  { name: "Facebook", icon: <FiFacebook />, link: "https://facebook.com" },
];

export default function Footer() {
  const { user, logout } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setShowModal(false);
    router.push("/login");
  };

  return (
    <footer className="w-full bg-gray-900 text-gray-200 pt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* NAVIGATION LINKS */}
        <div>
          <h3 className="font-bold text-lg mb-4">Sayt bo'limlari</h3>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-white transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="font-bold text-lg mb-4">Biz bilan bog'lanish</h3>

          <div className="flex flex-col gap-2 mb-4">
            <a href="tel:+74951543804" className="flex items-center gap-2 hover:text-white transition-colors">
              <FiPhone /> +7 495 154 38 04 (Moskva, 8:00-20:00)
            </a>
            <a href="tel:88005514874" className="flex items-center gap-2 hover:text-white transition-colors">
              <FiPhone /> 8 800 551 48 74 (Rossiya – bepul)
            </a>
            <a href="mailto:info@example.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <FiMail /> info@example.com
            </a>
            <div className="flex items-center gap-2">
              <FiMapPin /> Toshkent shahri, O‘zbekiston
            </div>
          </div>

          <div className="flex items-center gap-4 mt-2">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* USER ACCOUNT / LOGIN */}
        <div>
          <h3 className="font-bold text-lg mb-4">Sizning akkauntingiz</h3>
          {user ? (
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2">
                <FiPhone /> +{user.phoneNumber || user.phone || user.phonenumber}
              </span>
              <button
                onClick={() => setShowModal(true)}
                className="mt-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-white font-semibold flex items-center gap-2"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          ) : (
            <a
              href="/login"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-2xl bg-yellow-500 hover:bg-yellow-400 transition-all duration-200 shadow-md text-gray-900 font-bold text-[13px] tracking-wide whitespace-nowrap"
            >
              <FiLogIn /> Kirish
            </a>
          )}
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="mt-10 border-t border-gray-700 pt-4 pb-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} blackpheonix Company. Barcha huquqlar himoyalangan.
      </div>

      {/* Logout Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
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
    </footer>
  );
}