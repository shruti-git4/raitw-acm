/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        acm: {
          purple: {
            50: "#f7f3fb",
            100: "#efe6f6",
            200: "#dcc9ec",
            300: "#c3a3de",
            400: "#a674cb",
            500: "#8a4fb8",
            600: "#73399e",
            700: "#5f2e82",
            800: "#4d2669",
            900: "#3d1e54",
            950: "#251233",
          },
          lavender: {
            50: "#f5f6fd",
            100: "#ebedfb",
            200: "#d6d9f6",
            300: "#b6bcee",
            400: "#9099e3",
            500: "#7178d6",
            600: "#5c5fc4",
            700: "#4c4ca8",
            800: "#414189",
            900: "#38386e",
          },
          navy: "#1c1a2e",
          charcoal: "#2b2938",
        },
      },
      fontFamily: {
        display: ["'Sora'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(61, 30, 84, 0.08), 0 4px 20px -4px rgba(61, 30, 84, 0.06)",
        card: "0 1px 2px rgba(61,30,84,0.04), 0 8px 24px -8px rgba(61,30,84,0.10)",
        "card-hover": "0 4px 12px rgba(61,30,84,0.08), 0 16px 40px -12px rgba(61,30,84,0.18)",
      },
      backgroundImage: {
        "soft-purple": "linear-gradient(135deg, #f7f3fb 0%, #ebedfb 50%, #f5f6fd 100%)",
        "hero-gradient": "linear-gradient(135deg, #3d1e54 0%, #5f2e82 45%, #4c4ca8 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
