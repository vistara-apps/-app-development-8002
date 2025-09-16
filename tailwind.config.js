/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 15% 98%)',
        accent: 'hsl(30 85% 55%)',
        primary: 'hsl(210 40% 45%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(210 15% 15%)',
        'text-secondary': 'hsl(210 15% 45%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsla(0, 0%, 0%, 0.05)',
        'md': '0 4px 6px -1px hsla(210, 15%, 15%, 0.1), 0 2px 4px -2px hsla(210, 15%, 15%, 0.1)',
        'lg': '0 10px 15px -3px hsla(210, 15%, 15%, 0.1), 0 4px 6px -4px hsla(210, 15%, 15%, 0.1)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}