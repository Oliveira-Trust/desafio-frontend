/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2F80ED"
        },
        text: {
          primary: "#111827",
          muted: "#6B7280"
        },
        surface: {
          card: "#FFFFFF",
          base: "#F6F7F9"
        }
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(16, 24, 40, 0.05), 0 1px 3px 0 rgba(16, 24, 40, 0.10)"
      },
      borderRadius: { xl: "12px" }
    },
  },
  plugins: [],
}
