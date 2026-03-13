/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // 品牌色
        brand: {
          red: '#EE0000',
          'red-hover': '#CC0000',
          'red-light': '#FF3333',
        },
        // 工业主题
        industrial: {
          primary: '#EE0000',
          dark: '#131313',
          black: '#000000',
        },
        // 背景色
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F4F4F4',
          tertiary: '#F2F2F2',
          inverse: '#000000',
        },
        // 文字色
        text: {
          primary: '#131313',
          secondary: '#5C5C5C',
          tertiary: '#787878',
          inverse: '#FFFFFF',
          accent: '#EE0000',
        },
        // 边框与分割线
        border: {
          light: 'rgba(255, 255, 255, 0.2)',
          DEFAULT: 'rgba(0, 0, 0, 0.1)',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'system-ui', 'sans-serif'],
        roboto: ['Roboto', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // 使用 rem 单位 (1rem = 16px)
        'display': ['3.125rem', { lineHeight: '1.34', fontWeight: '700' }], // 50px
        'heading': ['3.125rem', { lineHeight: '1.7', fontWeight: '700' }],  // 50px
        'title': ['1.5rem', { lineHeight: '1.625', fontWeight: '700' }],    // 24px
        'label': ['1.25rem', { lineHeight: '1.25', fontWeight: '700' }],    // 20px
        'body': ['1.125rem', { lineHeight: '1.5', fontWeight: '400' }],     // 18px
        'body-sm': ['1rem', { lineHeight: '1.375', fontWeight: '400' }],    // 16px
        'caption': ['1rem', { lineHeight: '1.6875', fontWeight: '300' }],   // 16px light
        'stat': ['3.625rem', { lineHeight: '0.52', fontWeight: '700' }],    // 58px
      },
      spacing: {
        // 基于 4px 的网格系统，转换为 rem
        '18': '4.5rem',    // 72px
        '22': '5.5rem',    // 88px
        '30': '7.5rem',    // 120px
        '34': '8.5rem',    // 136px
        '38': '9.5rem',    // 152px
        '45': '11.25rem',  // 180px
        '85': '21.25rem',  // 340px
        '90': '22.5rem',   // 360px
        '128': '32rem',    // 512px
        '144': '36rem',    // 576px
        '180': '45rem',    // 720px
      },
      borderRadius: {
        'card': '0.625rem',   // 10px
        'button': '2.5rem',   // 40px
        'logo': '1.125rem',   // 18px
      },
      boxShadow: {
        'card': '0 0.25rem 1.25rem rgba(0, 0, 0, 0.46)',
        'image': '0 0.25rem 1.875rem rgba(0, 0, 0, 0.25)',
        'elevated': '0 0.5rem 2rem rgba(0, 0, 0, 0.15)',
      },
      maxWidth: {
        'container': '90rem', // 1440px
      },
      width: {
        'card': '22.5rem',    // 360px
        'card-sm': '20rem',   // 320px
      },
      height: {
        'card': '15.875rem',  // 254px
        'card-lg': '19rem',   // 304px
      },
    },
  },
  plugins: [],
}
