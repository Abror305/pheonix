/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [require("daisyui")],

  daisyui: {
    themes: [
      {
        spaceclothes: {
          primary: "#FFD400",
          secondary: "#1F2937",
          accent: "#F59E0B",
          neutral: "#111827",
          "base-100": "#ffffff",
          "base-200": "#f3f4f6",
          "base-300": "#e5e7eb",
          info: "#3ABFF8",
          success: "#36D399",
          warning: "#FFD400",
          error: "#F87272",
        },
      },
    ],
    darkTheme: "spaceclothes", // agar sistemada dark bo‘lsa ham shu theme ketsin
  },
};