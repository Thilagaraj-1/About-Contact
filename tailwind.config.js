/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050816',
        secondary: '#0B1120',
        primary: '#00B8FF',
        accent: '#36D9FF',
        text: '#F8FAFC',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(54,217,255,0.25), 0 20px 45px rgba(0,184,255,0.16)',
      },
    },
  },
  plugins: [],
};
