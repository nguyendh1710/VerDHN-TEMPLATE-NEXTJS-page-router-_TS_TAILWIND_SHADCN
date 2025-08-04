import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'brand-700': '#024897',
        'brand-600': '#025FCA',
        'primary-600': '#6C47FF',
        'primary-700': '#5639CC',
        'primary-50': '#F4F2FF',
        'primary-yellow': '#FACA4A',
        'primary-blue': '#0155C6',
        'secondary-50': '#F3F2F2',
        'text-primary': '#1C252E',
        'text-secondary': '#637381',
        'success-700': '#027A48',
        'success-50': '#ECFDF3',
      },
      fontFamily: {
        sans: ['var(--font-primary)', 'sans-serif'], // family/primary
        epilogue: ['Epilogue', 'sans-serif'], // Epilogue cho text nhỏ
      },
      fontSize: {
        xs: ['12px', '16px'], // font-size 12px, line-height 16px
        sm: ['14px', '20px'], // font-size 14px, line-height 20px
      },
      container: {
        // cấu hình cho container mặc định của Tailwind (khi cần dùng class container mặc định của Tailwind)
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1rem',
          md: '1.5rem',
          lg: '2rem',
          xl: '2rem',
          '2xl': '2rem',
        },
        screens: {
          '2xl': '1440px',
        },
      },
      maxWidth: {
        // cấu hình cho container tùy chỉnh và container-fluid tùy chỉnh
        container: '1440px', //  dùng class là max-w-container
        fluid: '1920px', //  dùng class là max-w-fluid
      },
    },
  },
  plugins: [],
};
export default config;
