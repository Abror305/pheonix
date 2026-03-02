"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    phoneNumber: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.phoneNumber || !form.password) {
      toast.error("Iltimos, telefon raqam va parolni kiriting!");
      return;
    }

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          phoneNumber: form.phoneNumber, // 👈 phoneNumber backendga shunday yuboriladi
          password: form.password,       // 👈 password backendga yuboriladi
        }
      );

      login(data); // kontekstga token va user ma'lumotlarni saqlash
      toast.success("Kirish muvaffaqiyatli!");
      router.push("/"); // login muvaffaqiyatli bo'lganda home page ga o'tish
    } catch (err) {
      toast.error(err.response?.data?.message || "Telefon raqam yoki parol noto‘g‘ri");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Kirish
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="tel"
            placeholder="Phone number (+998...)"
            value={form.phoneNumber} // 👈 controlled input
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password} // 👈 controlled input
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition">
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Ro'yxatdan o'tmaganmisiz?{" "}
          <a href="/register" className="text-indigo-600 font-semibold hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}