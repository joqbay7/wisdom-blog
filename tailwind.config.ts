import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta moderna e empática
        main: {
          DEFAULT: '#18181B', // Fundo principal (cinza escuro quente)
        },
        surface: {
          DEFAULT: '#23232A', // Fundo secundário (cinza escuro levemente azulado)
        },
        gold: {
          DEFAULT: '#E3C770', // Dourado fosco
        },
        accent: {
          DEFAULT: '#5B9A8B', // Verde esmeralda elegante
        },
        // Para textos e detalhes
        text: {
          DEFAULT: '#F4F4F5', // Texto principal
          subtle: '#A1A1AA', // Texto secundário
        },
        border: {
          DEFAULT: '#2D2D34', // Bordas discretas
          gold: '#E3C770', // Bordas douradas
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        serif: ['Crimson Pro', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: theme('colors.text.DEFAULT'),
            h1: { color: theme('colors.gold.DEFAULT') },
            h2: { color: theme('colors.gold.DEFAULT') },
            h3: { color: theme('colors.gold.DEFAULT') },
            blockquote: {
              borderLeftColor: theme('colors.gold.DEFAULT'),
              backgroundColor: theme('colors.surface.DEFAULT'),
              color: theme('colors.accent.DEFAULT'),
            },
            a: { color: theme('colors.gold.DEFAULT'), textDecoration: 'underline' },
            strong: { color: theme('colors.gold.DEFAULT') },
            code: { color: theme('colors.accent.DEFAULT') },
          },
        },
        light: {
          css: {
            color: theme('colors.text.DEFAULT'),
            h1: { color: theme('colors.gold.DEFAULT') },
            h2: { color: theme('colors.gold.DEFAULT') },
            h3: { color: theme('colors.gold.DEFAULT') },
            blockquote: {
              borderLeftColor: theme('colors.gold.DEFAULT'),
              backgroundColor: theme('colors.surface.DEFAULT'),
              color: theme('colors.accent.DEFAULT'),
            },
            a: { color: theme('colors.gold.DEFAULT'), textDecoration: 'underline' },
            strong: { color: theme('colors.gold.DEFAULT') },
            code: { color: theme('colors.accent.DEFAULT') },
          },
        },
        dark: {
          css: {
            color: theme('colors.text.DEFAULT'),
            h1: { color: theme('colors.gold.DEFAULT') },
            h2: { color: theme('colors.gold.DEFAULT') },
            h3: { color: theme('colors.gold.DEFAULT') },
            blockquote: {
              borderLeftColor: theme('colors.gold.DEFAULT'),
              backgroundColor: theme('colors.surface.DEFAULT'),
              color: theme('colors.accent.DEFAULT'),
            },
            a: { color: theme('colors.gold.DEFAULT'), textDecoration: 'underline' },
            strong: { color: theme('colors.gold.DEFAULT') },
            code: { color: theme('colors.accent.DEFAULT') },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
