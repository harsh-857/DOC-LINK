/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0f766e', // teal-700
                    light: '#14b8a6',   // teal-500
                    dark: '#115e59',    // teal-800
                },
                secondary: {
                    DEFAULT: '#0891b2', // cyan-600
                    light: '#06b6d4',   // cyan-500
                    dark: '#0e7490',    // cyan-700
                },
                accent: {
                    DEFAULT: '#f59e0b', // amber-500
                    red: '#ef4444',     // red-500
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
