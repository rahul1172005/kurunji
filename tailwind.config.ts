import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-outfit)", "sans-serif"],
            },
            colors: {
                phoenix: {
                    primary: "#FF6A00", // Start of gradient
                    primaryDark: "#FF3D00", // End of gradient
                    accent: "#FFB703", // Gold
                    dark: "#0F172A", // Dark Charcoal
                    light: "#F7F9FC", // Light Gray background
                    white: "#FFFFFF",
                    muted: "#64748B", // Slate 500
                },
            },
            backgroundImage: {
                "phoenix-gradient": "linear-gradient(135deg, #FF6A00 0%, #FF3D00 100%)",
                "phoenix-gradient-hover": "linear-gradient(135deg, #FF8533 0%, #FF521F 100%)",
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                'card': '0 10px 40px -10px rgba(0, 0, 0, 0.08)',
                'glow': '0 0 20px rgba(255, 106, 0, 0.3)',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
        },
    },
    plugins: [],
};
export default config;
