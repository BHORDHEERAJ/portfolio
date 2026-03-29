/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(24px, -18px) scale(1.05)" },
          "66%": { transform: "translate(-18px, 18px) scale(0.95)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        blob: "blob 10s ease-in-out infinite",
        shine: "shine 3.5s ease-in-out infinite alternate",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,.18), 0 12px 35px rgba(59,130,246,.18)",
      },
    },
  },
  plugins: [],
};
