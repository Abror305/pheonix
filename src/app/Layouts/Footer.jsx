"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import {
  FiPhone, FiMail, FiMapPin,
  FiInstagram, FiFacebook,
  FiLogOut, FiLogIn, FiUser,
  FiSend
} from "react-icons/fi";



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
    <>
      <footer className="w-full bg-gray-50 border-t border-gray-200 pt-12 pb-0">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-10 pb-12">

          <div>
            <h3 className="font-bold text-gray-900 text-base mb-6">Bog'lanish</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+74951543804"
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <FiPhone size={15} />
                  </span>
                  +7 495 154 38 04
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@blackphoenix.uz"
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <FiMail size={15} />
                  </span>
                  info@blackphoenix.uz
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                  <FiMapPin size={15} />
                </span>
                Toshkent, Chilonzor 1-kvartal
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 text-base mb-6">Bizning sahifalar</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="https://instagram.com/black_phoenix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <FiInstagram size={15} />
                  </span>
                  @black_phoenix
                </a>
              </li>

              <li>
                <a
                  href="https://facebook.com/black_phoenix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <FiFacebook size={15} />
                  </span>
                  @black_phoenix
                </a>
              </li>

              <li>
                <a
                  href="https://t.me/black_phoenix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-yellow-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-500">
                    <FiSend size={15} />
                  </span>
                  @black_phoenix
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 text-base mb-6">Shaxsiy kabinet</h3>
            {user ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 bg-white">
                  <span className="w-9 h-9 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                    <FiUser size={17} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Foydalanuvchi</p>
                    <p className="text-sm font-semibold text-gray-800">
                      +{user.phoneNumber || user.phone || user.phonenumber}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl px-4 py-3 bg-white text-red-500 font-semibold text-sm hover:bg-red-50 hover:border-red-200 transition-all"
                >
                  <FiLogOut size={15} />
                  Chiqish
                </button>
              </div>
            ) : (
              <a
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 transition-colors text-gray-900 font-bold text-sm shadow-sm"
              >
                <FiLogIn size={15} /> Kirish
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 py-5 px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-gray-800 text-white flex items-center justify-center font-bold text-xs">B</span>
              <span>&copy; {new Date().getFullYear()} BlackPhoenix. Barcha huquqlar himoyalangan.</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-gray-600 transition-colors">Maxfiylik siyosati</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Ommaviy oferta</a>
            </div>
          </div>
        </div>
      </footer>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl p-7 w-[90%] max-w-sm text-center shadow-xl">
            <h2 className="text-base font-bold mb-2 text-gray-800">Akkauntdan chiqish</h2>
            <p className="text-sm text-gray-500 mb-6">Haqiqatan ham chiqmoqchimisiz?</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={handleLogout}
                className="px-5 py-2.5 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-colors"
              >
                Ha, chiqish
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}