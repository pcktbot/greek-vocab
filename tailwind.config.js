/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      fontFamily: {
        greek: ['"Noto Serif"', 'Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
}

