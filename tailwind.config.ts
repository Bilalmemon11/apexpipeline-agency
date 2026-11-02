import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A1128",
        surface: {
          DEFAULT: "#0F172A",
          card: "#131F37",
        },
        accent: {
          cyan: "#00E5FF",
          blue: "#0070F3",
        },
        "text-primary": "#F8FAFC",
        "text-muted": "#94A3B8",
        "border-subtle": "rgba(255, 255, 255, 0.08)",
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at 50% 0%, rgba(0, 229, 255, 0.15) 0%, transparent 60%)",
        "radial-accent": "radial-gradient(circle at 50% 50%, rgba(0, 112, 243, 0.12) 0%, transparent 70%)",
        "cyan-gradient": "linear-gradient(135deg, #00E5FF 0%, #0070F3 100%)",
      },
      boxShadow: {
        "cyan-glow": "0 0 25px -5px rgba(0, 229, 255, 0.35)",
        "cyan-glow-lg": "0 0 45px -5px rgba(0, 229, 255, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
