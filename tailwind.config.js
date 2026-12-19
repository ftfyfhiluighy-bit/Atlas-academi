export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#060f24', 900: '#0B1B3A', 800: '#12275282', 700: '#1B3566' },
        gold: { 300: '#E4C882', 400: '#D8B35F', 500: '#C9A24B', 600: '#A8842F' }
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], serif: ['Playfair Display', 'Georgia', 'serif'] },
      keyframes: { fadeUp: { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'none' } } },
      animation: { 'fade-up': 'fadeUp .7s ease both' }
    }
  },
  plugins: []
}
