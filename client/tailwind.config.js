/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        cyber: ['IBM Plex Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        hud: ['IBM Plex Sans', 'IBM Plex Mono', 'sans-serif'],
        display: ['IBM Plex Sans', 'sans-serif'],
      },
      colors: {
        cyan: {
          50: '#e8fbf7', 100: '#c8f3e9', 200: '#9be5d5', 300: '#70d4c2',
          400: '#55c3ae', 500: '#3da994', 600: '#2e8777', 700: '#276b60',
          800: '#23564f', 900: '#204743', 950: '#0d2927',
        },
        sky: {
          50: '#eff8fa', 100: '#d8eef2', 200: '#b8dfe6', 300: '#8fcbd6',
          400: '#69b4c2', 500: '#4d97a5', 600: '#3e7986', 700: '#37626d',
          800: '#32515a', 900: '#2d454d', 950: '#192b31',
        },
        cyber: {
          bg: '#0B1114',
          surface: '#10191D',
          card: '#141F23',
          panel: '#19262A',
          dark: '#080D10',
          border: 'rgba(137, 172, 167, 0.17)',
          borderSubtle: 'rgba(154, 169, 168, 0.12)',
          cyan: '#55C3AE',
          cyanGlow: 'rgba(85, 195, 174, 0.14)',
          blue: '#69B4C2',
          deepBlue: '#4D97A5',
          purple: '#9584B8',
          green: '#77BD9A',
          emerald: '#63A982',
          red: '#E57979',
          rose: '#D96D79',
          amber: '#D7A85E',
        },
      },
      boxShadow: {
        'hud-cyan': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'hud-red': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'hud-green': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'panel': '0 12px 32px -8px rgba(0, 0, 0, 0.34)',
        'neon-cyan': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'neon-red': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'neon-green': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'neon-amber': '0 4px 14px rgba(0, 0, 0, 0.18)',
        'card-glow': '0 8px 24px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulseSlow 3s ease-in-out infinite',
        radarSweep: 'radarSweep 5s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
