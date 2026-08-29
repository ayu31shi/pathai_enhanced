/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0a0f1f",
          900: "#0f172a",
          800: "#151f38"
        },
        brand: {
          blue: "#2563eb",
          teal: "#14b8a6"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0f172a 0%, #1e3a5f 45%, #0f766e 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(20,184,166,0.08) 100%)"
      }
    }
  },
  plugins: []
};
