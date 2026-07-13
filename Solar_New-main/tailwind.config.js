/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f59e0b', // amber-500
          hover: '#d97706',   // amber-600
          light: '#fef3c7',   // amber-100
        },
        secondary: {
          DEFAULT: '#059669', // emerald-600
          hover: '#047857',   // emerald-700
          light: '#d1fae5',   // emerald-100
        },
        dark: {
          DEFAULT: '#0f172a', // slate-900
          light: '#1e293b',   // slate-800
          border: '#334155',  // slate-700
        },
        darker: '#020617',    // slate-950
        light: {
          DEFAULT: '#f8fafc', // slate-50
          dark: '#f1f5f9',    // slate-100
          border: '#e2e8f0',  // slate-200
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
      }
    },
  },
  plugins: [],
}
