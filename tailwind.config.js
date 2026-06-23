/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // ---- Reference CSS custom properties mapped to theme tokens ----
      colors: {
        navy: '#040C18', // --navy  (hero / deepest)
        navyBand: '#04161E', // --navy-2 (section band)
        navyCard: '#0B2233', // --navy-3 (card on navy)
        steel: '#1B364D', // --steel (hairline / borders)
        orange: '#F47A1F', // --orange (brand accent)
        orangeHover: '#FF8C2E', // --orange-2 (hover)
        ink: '#0C1B26', // --ink (dark text on light)
        slate: '#5B6B78', // --slate (body text on light)
        slateMuted: '#8A98A4', // --slate-2 (muted on light)
        mist: '#F4F6F8', // --mist (light band)
        line: '#E4E9ED', // --line (light divider)
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        wrap: '1180px', // --maxw
      },
      borderRadius: {
        pill: '40px', // rounded pill buttons
        card: '16px', // --radius
      },
      boxShadow: {
        card: '0 24px 60px -20px rgba(4,12,24,.45)', // --shadow
        btn: '0 10px 24px -8px rgba(244,122,31,.6)',
        btnHover: '0 16px 30px -8px rgba(244,122,31,.7)',
      },
      letterSpacing: {
        tightest: '-.03em',
        tighter2: '-.02em',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(244,122,31,.55)' },
          '70%': { boxShadow: '0 0 0 10px rgba(244,122,31,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(244,122,31,0)' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 2s infinite',
      },
    },
  },
  plugins: [],
}
