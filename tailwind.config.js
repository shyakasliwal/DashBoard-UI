/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Figma design tokens */
        page: "#F8FAFC",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#1A73E8",
          hover: "#1557B0",
          light: "#E8F1FD",
          border: "#1A73E8",
        },
        ink: {
          DEFAULT: "#1F2937",
          secondary: "#4B5563",
          muted: "#6B7280",
          placeholder: "#9CA3AF",
        },
        border: {
          DEFAULT: "#E5E7EB",
          light: "#F3F4F6",
        },
        input: {
          DEFAULT: "#F3F4F6",
          disabled: "#E5E7EB",
        },
        accent: {
          upgrade: "#F59E0B",
          "upgrade-hover": "#D97706",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        "display-price": ["2rem", { lineHeight: "2.5rem", letterSpacing: "-0.02em" }],
        "total-price": ["1.75rem", { lineHeight: "2.25rem", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
        "card-md": "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
      },
      borderRadius: {
        input: "0.5rem",
        card: "0.75rem",
      },
      spacing: {
        "4.5": "1.125rem",
        18: "4.5rem",
      },
      maxWidth: {
        checkout: "75rem",
      },
    },
  },
  plugins: [],
};
