/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                'dark-bg': '#111111',
                'gold-accent': '#D4AF37',
            },
            fontFamily: {
                'sans': ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
