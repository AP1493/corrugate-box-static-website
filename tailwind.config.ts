import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium Gold/Brown color scheme for Amubja Containers
        background: '#0f0e0a', // Deep charcoal black
        foreground: '#f5f1e8', // Warm off-white
        primary: '#d4a574', // Warm gold
        'primary-dark': '#b8956b', // Darker gold
        'primary-light': '#e8c4a0', // Light gold
        secondary: '#8b7355', // Rich brown
        'secondary-dark': '#6b5844', // Darker brown
        accent: '#e8c4a0', // Light gold accent
        'neutral-50': '#faf9f7',
        'neutral-100': '#f5f1e8',
        'neutral-200': '#e8e3d8',
        'neutral-300': '#dcd5c8',
        'neutral-400': '#c0b8a8',
        'neutral-500': '#a39a8a',
        'neutral-600': '#8b7355',
        'neutral-700': '#6b5844',
        'neutral-800': '#4a4338',
        'neutral-900': '#2e2b27',
        'neutral-950': '#1a1815',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(212, 165, 116, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(212, 165, 116, 0.6)' },
        },
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 165, 116, 0.3)',
        'gold-glow-lg': '0 0 40px rgba(212, 165, 116, 0.5)',
        premium: '0 20px 60px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}

export default config
