/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        secondary: "#F5F5F5",
        border: "#E5E7EB",
        textPrimary: "#000000",
        textSecondary: "#6B7280",
        error: "#EF4444",
        success: "#22C55E",
      },
    },
  },
  plugins: [],
};
