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
                background: '#F2F4F7', // Soft Light Gray
                surface: '#FFFFFF',    // Pure White
                primary: '#000000',    // Black
                'macro-protein': '#FF6B6B', // Coral Red
                'macro-carbs': '#FFD93D',   // Warm Yellow
                'macro-fats': '#4D96FF',    // Soft Blue
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
export default config;
