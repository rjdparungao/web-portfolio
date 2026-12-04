module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      colors: {
        hextech: {
          void: '#040814',
          deep: '#071124',
          surface: '#0B1A33',
          blue: '#00D4FF',
          cyan: '#38BDF8',
          electric: '#2563EB',
          gold: '#C89B3C',
          goldLight: '#F0E6D2',
        },
      },
      animation: {
        'spin-slow': 'spin 44s linear infinite',
        'spin-reverse-slower': 'spinReverse 60s linear infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
}
