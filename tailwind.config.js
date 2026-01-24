const { text } = require('stream/consumers');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,js,tsx,ts}"],
  theme: {
    extend: {
      colors: {
        system: {
          background: "hsl(var(--background))",
          surface: "hsl(var(--surface))",
          success: "hsl(var(--success))",
          error: "hsl(var(--error))",
          alert: "hsl(var(--alert))",
          neutral: "hsl(var(--neutral))",
          info: "hsl(var(--info))",
          text: {
            badge: "hsl(var(--text-badge))",
            primary: "hsl(var(--text-primary))",
            secondary: "hsl(var(--text-secondary))",
          }
        }
      },
    },
  },
  plugins: [],
}
