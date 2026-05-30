/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        inter: ['"Inter Tight"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        bg: "#f4f1ea",
        bg2: "#ebe7dc",
        bg3: "#e2ddd0",
        ink: "#141414",
        ink2: "#2a2a2a",
        muted: "#6b6760",
        accent: "#d54a1f",
        accent2: "#8a3a14",
        line: "#1414141a",
      },
      fontSize: {
        'fluid-h1': 'clamp(56px, 9vw, 132px)',
        'fluid-section': 'clamp(36px, 5vw, 64px)',
        'fluid-contact': 'clamp(48px, 8vw, 120px)',
      },
      lineHeight: {
        'hero': '0.92',
        'contact': '0.95',
      },
      letterSpacing: {
        'tight-hero': '-0.04em',
        'tight-section': '-0.03em',
        'tight-title': '-0.02em',
        'wide-tag': '0.15em',
        'wide-mono': '0.1em',
      },
      maxWidth: {
        'site': '1400px',
      },
      borderColor: {
        DEFAULT: '#1414141a',
      },
    },
  },
  plugins: [],
}
