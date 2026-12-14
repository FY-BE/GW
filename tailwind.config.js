/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0052CC',
          sky: '#0066CC',
          dark: '#05070B',
          ink: '#111827',
          surface: '#F5F5F7',
          panel: '#E8EBF0',
          line: '#E5E7EB',
        },
      },
      maxWidth: {
        site: '1360px',
      },
      fontFamily: {
        sans: [
          '"PingFang SC"',
          '"Microsoft YaHei"',
          'Inter',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
