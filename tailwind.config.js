export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // RGB channels so opacity modifiers like bg-bg/90 or bg-accent/20 work.
        bg: 'rgb(var(--rgb-bg) / <alpha-value>)',
        'bg-light': 'rgb(var(--rgb-bg-light) / <alpha-value>)',
        accent: 'rgb(var(--rgb-accent) / <alpha-value>)',
        'text-dark': 'rgb(var(--rgb-text-dark) / <alpha-value>)',
        'text-light': 'rgb(var(--rgb-text-light) / <alpha-value>)',
        star: 'rgb(var(--rgb-star) / <alpha-value>)',
        bubble: 'var(--color-bubble)',
      },
      fontFamily: {
        syne: ['Poppins', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
