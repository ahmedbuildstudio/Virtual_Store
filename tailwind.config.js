/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/common/**/*.{js,jsx}",
    "./src/store/**/*.{js,jsx}",
    "./src/context/**/*.{js,jsx}",
    "./src/helpers/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tech-blue': '#1560BD',
        'tech-blue-light': '#D2E4FA',
        'tech-blue-dark': '#11509D',
        'slate-blue': '#536878',
        'slate-blue-light': '#A5C9F5',
        'slate-blue-dark': '#465764',
        'dark-cyan': '#008B8B',
        'dark-cyan-light': '#83FFFF',
        'dark-cyan-dark': '#005C5C',
        'slate-50': '#F8FAFC',
        'slate-100': '#F1F5F9',
        'slate-200': '#E2E8F0',
        'slate-700': '#374151',
        'slate-800': '#1F2937',
        'slate-900': '#111827',
      },
      fontFamily: {
        'heading': ['Space Grotesk', 'sans-serif'],
        'body': ['Source Sans 3', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.08)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}

