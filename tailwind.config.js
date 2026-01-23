/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,tsx,ts}"],
  theme: {
    extend: {
      system: {
        background:{
          DEFAULT: '#F8FAFC',
          dark: '#0F172A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
        },
        success: {
          DEFAULT: '#10B981',
          dark: '#34D399',
        },
        error: {
          DEFAULT: '#EF4444',
          dark: '#F87171',
        },
        neutral: {
          DEFAULT: '#64748B',
          dark: '#334155',
          light: '#94A3B8',
        },
      },
    },
  },
  plugins: [],
}
