import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070818",
        panel: "#11122b",
        panelSoft: "#171638",
        brand: "#8b3dff",
        brandSoft: "#b95cff",
        gain: "#23e6a8",
        loss: "#ff4d7d",
        warning: "#ffb020"
      },
      boxShadow: {
        glow: "0 0 40px rgba(139, 61, 255, 0.24)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        tradepilot: {
          primary: "#8b3dff",
          secondary: "#b95cff",
          accent: "#23e6a8",
          neutral: "#11122b",
          "base-100": "#070818",
          "base-200": "#0d0e22",
          "base-300": "#171638",
          info: "#6ea8ff",
          success: "#23e6a8",
          warning: "#ffb020",
          error: "#ff4d7d"
        }
      }
    ],
    darkTheme: "tradepilot"
  }
};

export default config;
