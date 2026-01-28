/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        // Light Mode (Paper/Ink)
        'paper': '#F9F7F2',
        'ink-black': '#1a1a1a',
        'ink-light': '#4a4a4a',
        'classic-border': '#e2e2e2',

        // Dark Mode (Midnight/Starlight)
        'night': '#0f172a',       // Deep Blue/Black
        'starlight': '#f8fafc',   // Soft White
        'moonlight': '#94a3b8',   // Muted Grey/Blue
        'dark-border': '#1e293b',
        'dark-card': '#1e293b',   // 

        // Accents
        'brand-primary': '#2c3e50',
        'brand-primary-dark': '#60a5fa', // Lighter blue for dark mode
        'brand-accent': '#c0392b',

        'sentiment-pos': '#27ae60',
        'sentiment-neg': '#c0392b',
        'sentiment-neu': '#7f8c8d',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
