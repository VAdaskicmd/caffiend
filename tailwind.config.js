/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "rgb(139 94 60 / 0.35)",
        input: "rgb(42 37 33)",
        ring: "rgb(139 94 60)",
        background: "rgb(23 20 18)",
        foreground: "rgb(244 239 231)",
        primary: {
          DEFAULT: "rgb(35 30 26)",
          foreground: "rgb(244 239 231)",
        },
        secondary: {
          DEFAULT: "rgb(50 43 38)",
          foreground: "rgb(244 239 231)",
        },
        tertiary: {
          DEFAULT: "rgb(139 94 60)",
          foreground: "rgb(244 239 231)",
        },
        neutral: {
          DEFAULT: "rgb(244 239 231)",
          foreground: "rgb(23 20 18)",
        },
        muted: {
          DEFAULT: "rgb(60 52 46)",
          foreground: "rgb(180 165 148)",
        },
        accent: {
          DEFAULT: "rgb(139 94 60)",
          foreground: "rgb(244 239 231)",
        },
        card: {
          DEFAULT: "rgb(35 30 26)",
          foreground: "rgb(244 239 231)",
        },
        popover: {
          DEFAULT: "rgb(35 30 26)",
          foreground: "rgb(244 239 231)",
        },
        success: {
          DEFAULT: "hsl(152 48% 36%)",
          foreground: "rgb(244 239 231)",
        },
        warning: {
          DEFAULT: "hsl(36 88% 52%)",
          foreground: "rgb(23 20 18)",
        },
        gray: {
          50: "rgb(244 239 231)",
          100: "rgb(220 210 196)",
          200: "rgb(180 165 148)",
          300: "rgb(140 124 108)",
          400: "rgb(110 90 72)",
          500: "rgb(139 94 60)",
          600: "rgb(100 68 42)",
          700: "rgb(70 55 44)",
          800: "rgb(50 43 38)",
          900: "rgb(23 20 18)",
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"DM Sans"', "sans-serif"],
        serif: ['"Source Serif Pro"', "serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      backgroundImage: {
        "gradient-1":
          "linear-gradient(135deg, rgb(23 20 18) 0%, rgb(35 30 26) 45%, rgb(60 45 32) 100%)",
        "gradient-2":
          "linear-gradient(180deg, rgb(244 239 231) 0%, rgb(220 210 196) 100%)",
        "button-border-gradient":
          "linear-gradient(135deg, rgb(139 94 60 / 0.9), rgb(100 68 42 / 0.9))",
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        pill: "999px",
      },
      boxShadow: {
        none: "none",
      },
      transitionTimingFunction: {
        premium: "ease-in",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
