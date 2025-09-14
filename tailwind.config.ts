import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./**/*.{js,ts,jsx,tsx,mdx}",  // project ke sab folders/files
    "!./node_modules/**/*",
    "!./.next/**/*",
    "!./out/**/*",
    "!./dist/**/*",
    "!./coverage/**/*",
    "!./.git/**/*",
  ],
  theme: {
  	extend: {
  keyframes: {
    float: {
      '0%,100%': { transform: 'translateY(0)' },
      '50%': { transform: 'translateY(-10px)' },
    },
    drift: {
      '0%,100%': { transform: 'translateX(0)' },
      '50%': { transform: 'translateX(6px)' },
    },
  },
  animation: {
    float: 'float 6s ease-in-out infinite',
    'float-slow': 'float 9s ease-in-out infinite',
    drift: 'drift 8s ease-in-out infinite',
  },
  colors: {
    // Neon
    neon: {
      green: '#B7FF52',
      greenSoft: 'rgba(183, 255, 82, 0.12)',
    },

    // Standard theme colors without CSS variables
    background: '#ffffff',
    foreground: '#000000',

    card: {
      DEFAULT: '#f4f4f5',
      foreground: '#1c1c1c',
    },
    popover: {
      DEFAULT: '#f8f9fa',
      foreground: '#111111',
    },
    primary: {
      DEFAULT: '#2563eb', // blue-600
      foreground: '#ffffff',
    },
    secondary: {
      DEFAULT: '#6b7280', // gray-500
      foreground: '#ffffff',
    },
    muted: {
      DEFAULT: '#f3f4f6', // gray-100
      foreground: '#6b7280', // gray-500
    },
    accent: {
      DEFAULT: '#10b981', // emerald-500
      foreground: '#ffffff',
    },
    destructive: {
      DEFAULT: '#dc2626', // red-600
      foreground: '#ffffff',
    },

    border: '#e5e7eb', // gray-200
    input: '#d1d5db', // gray-300
    ring: '#3b82f6', // blue-500

    chart: {
      '1': '#6366f1', // indigo-500
      '2': '#f59e0b', // amber-500
      '3': '#10b981', // emerald-500
      '4': '#ec4899', // pink-500
      '5': '#22d3ee', // cyan-400
    },
  },

  borderRadius: {
    lg: '0.75rem', // 12px
    md: '0.5rem',  // 8px
    sm: '0.375rem' // 6px
  }
}

  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

