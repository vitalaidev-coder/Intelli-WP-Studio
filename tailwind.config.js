/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0A0F1D',       // Primary Dark (Deep Space Navy)
          surface: '#1E293B',    // Slate Grey Surface
          cyan: '#00F0FF',       // AI Tech Accent (Electric Cyan)
          purple: '#8B5CF6',     // Studio Purple (Royal Purple)
          light: '#F8FAFC',      // Foreground Light (Crisp Off-White)
          coral: '#F43F5E',      // Warm Accent (Sunset Coral)
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #00F0FF 0%, #8B5CF6 100%)',
        'dark-glow': 'radial-gradient(circle at top, rgba(139, 92, 246, 0.15), transparent 50%)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        title: ['Sora', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
