/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                governmentDarkB: '#1a365d',
                governmentTeal: '#008080',
                governmentLight: '#f7fafc',
            }
        },
    },
    plugins: [],
}
