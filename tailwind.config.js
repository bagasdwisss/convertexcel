/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          navy: '#1E2340',
          slate: '#525B76',
          blue: '#3B5BFF',
          blueHover: '#2E4AE6',
          purple: '#5B32D6',
          canvas: '#F8FAFC',
          border: '#E2E8F0',
        },
      },
      boxShadow: {
        'cta-blue': '0 8px 20px -4px rgba(59, 91, 255, 0.42)',
        'cta-blue-hover': '0 12px 24px -4px rgba(59, 91, 255, 0.52)',
        'floating-card': '0 20px 50px -12px rgba(30, 35, 64, 0.10)',
        'subtle-card': '0 1px 3px rgba(30, 35, 64, 0.05), 0 1px 2px rgba(30, 35, 64, 0.03)',
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
}
