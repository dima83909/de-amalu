import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        "bg-primary": "#0a0806",
        gold: "#C9A84C",
        "gold-light": "#E8D5A3",
        diamond: "#F5F0E8",
        burgundy: "#3D0C11"
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-montserrat)", "sans-serif"]
      }
    }
  }
};

export default config;
